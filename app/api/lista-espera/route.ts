import { NextResponse } from 'next/server';

/**
 * Lista de espera do ZapLink Pro (landing teaser).
 *
 * Destino dos cadastros: definido pela variável de ambiente
 * WAITLIST_WEBHOOK_URL (endpoint HTTPS que recebe um POST JSON por cadastro;
 * destino escolhido: web app do Google Apps Script gravando em planilha).
 * Opcionalmente, WAITLIST_WEBHOOK_TOKEN é enviado no campo "token" do corpo
 * JSON (o Apps Script não lê o header Authorization) e também como
 * "Authorization: Bearer", para compatibilidade com webhooks genéricos.
 * Nunca exponha o token em resposta ou log.
 *
 * O Apps Script responde HTTP 200 mesmo recusando, com JSON { ok: false }.
 * Por isso o corpo da resposta é conferido: se for JSON com campo "ok", só
 * "ok": true conta como sucesso. Recusa, erro HTTP ou JSON inválido quando
 * JSON era esperado viram erro para o visitante (falha fechada).
 *
 * Sem WAITLIST_WEBHOOK_URL configurada, a rota FALHA FECHADA com HTTP 503 e
 * nenhum cadastro é dado como recebido. Nunca simule sucesso aqui: se o lead
 * não foi gravado em algum destino real, a resposta precisa ser de erro.
 */

const TIPOS = [
  'Loja / varejo',
  'Serviços',
  'Clínica / saúde',
  'Alimentação',
  'Imobiliária',
  'Educação',
  'Outro',
];

type Payload = {
  nome?: unknown;
  whatsapp?: unknown;
  email?: unknown;
  tipoNegocio?: unknown;
  consentimento?: unknown;
  campoExtra7?: unknown; // honeypot (nome neutro anti-autofill)
};

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

// Aquecimento do destino (Apps Script tem "partida a frio" de vários
// segundos quando fica ocioso). O formulário chama GET ao primeiro foco,
// enquanto a pessoa ainda preenche os campos, para o POST de envio já
// encontrar o destino acordado. Sem dados e sem token: é só o doGet do
// web app. Limitado a 1 chamada por minuto por instância para não virar
// vetor de abuso contra a cota do Apps Script.
let lastWarmAt = 0;

export async function GET() {
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ ok: false, error: 'waitlist_not_configured' }, { status: 503 });
  }
  const now = Date.now();
  if (now - lastWarmAt < 60_000) {
    return NextResponse.json({ ok: true, warmed: 'recent' });
  }
  lastWarmAt = now;
  try {
    await fetch(webhookUrl, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Aquecimento é best-effort: falhar aqui não bloqueia o cadastro.
    return NextResponse.json({ ok: false, error: 'warm_failed' }, { status: 502 });
  }
  return NextResponse.json({ ok: true, warmed: 'now' });
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return badRequest('Envio inválido.');
  }

  // Honeypot preenchido = robô de spam. Descarta sem gravar nada, mas
  // registra o descarte (sem dados pessoais) para nenhum lead sumir sem
  // rastro. O campo antigo NÃO descarta mais: o autofill do navegador o
  // preenchia e um cadastro real foi perdido em 2026-12-16.
  if (typeof body.campoExtra7 === 'string' && body.campoExtra7.trim() !== '') {
    console.warn('waitlist_honeypot_discarded');
    return NextResponse.json({ ok: true });
  }

  const nome = typeof body.nome === 'string' ? body.nome.trim().slice(0, 120) : '';
  const whatsappRaw = typeof body.whatsapp === 'string' ? body.whatsapp.trim().slice(0, 25) : '';
  const whatsapp = whatsappRaw.replace(/\D/g, '');
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 160) : '';
  const tipoNegocio = typeof body.tipoNegocio === 'string' ? body.tipoNegocio : '';

  if (nome.length < 2) return badRequest('Informe seu nome.');
  if (whatsapp.length < 10 || whatsapp.length > 13) {
    return badRequest('Informe um WhatsApp válido com DDD.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return badRequest('Informe um e-mail válido.');
  if (!TIPOS.includes(tipoNegocio)) return badRequest('Selecione o tipo do seu negócio.');
  if (body.consentimento !== true) {
    return badRequest('É preciso autorizar o contato sobre o lançamento.');
  }

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhookUrl) {
    // Destino ainda não configurado: falha fechada, sem fingir cadastro.
    return NextResponse.json(
      { ok: false, error: 'waitlist_not_configured' },
      { status: 503 },
    );
  }

  const lead = {
    nome,
    whatsapp,
    email,
    tipoNegocio,
    consentimento: true,
    origem: 'landing-teaser-zaplinkpro',
    criadoEm: new Date().toISOString(),
  };

  const destinationFailed = () =>
    NextResponse.json({ ok: false, error: 'waitlist_destination_failed' }, { status: 502 });

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const token = process.env.WAITLIST_WEBHOOK_TOKEN;
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      // Token também no corpo: o Apps Script não lê o header Authorization.
      body: JSON.stringify(token ? { ...lead, token } : lead),
      // 15s: destino aquecido responde em ~2-3s; a folga cobre uma
      // partida a frio moderada sem deixar o visitante esperando demais.
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      return destinationFailed();
    }
    // Apps Script responde HTTP 200 mesmo recusando ({ ok: false }).
    // Só confirme o cadastro se o destino realmente aceitou.
    const text = await response.text();
    if (text.trim() !== '') {
      let parsed: unknown;
      try {
        parsed = JSON.parse(text);
      } catch {
        // JSON era esperado (content-type JSON) mas veio inválido: falha fechada.
        // Corpo não-JSON de webhook genérico com HTTP ok segue aceito.
        if ((response.headers.get('content-type') ?? '').includes('json')) {
          return destinationFailed();
        }
        parsed = undefined;
      }
      if (
        parsed !== null &&
        typeof parsed === 'object' &&
        'ok' in parsed &&
        (parsed as { ok?: unknown }).ok !== true
      ) {
        return destinationFailed();
      }
    }
  } catch (err) {
    // Timeout é ambíguo: o destino pode ter gravado e só a confirmação
    // atrasou (aconteceu no teste em produção: linha gravada, resposta
    // lenta). Não afirme que NÃO registrou; sinalize o desconhecido para
    // o formulário pedir uma pausa antes de reenviar, evitando duplicar.
    if (err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError')) {
      return NextResponse.json(
        { ok: false, error: 'waitlist_timeout_unknown' },
        { status: 504 },
      );
    }
    return destinationFailed();
  }

  return NextResponse.json({ ok: true });
}
