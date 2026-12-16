import { NextResponse } from 'next/server';

/**
 * Lista de espera do ZapLink Pro (landing teaser).
 *
 * Destino dos cadastros: definido pela variável de ambiente
 * WAITLIST_WEBHOOK_URL (endpoint HTTPS que recebe um POST JSON por cadastro,
 * por exemplo um webhook do CRM/planilha/automação escolhido pela Ridolfi Web).
 * Opcionalmente, WAITLIST_WEBHOOK_TOKEN é enviado como "Authorization: Bearer".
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
  empresaSite?: unknown;
};

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return badRequest('Envio inválido.');
  }

  // Honeypot preenchido = robô de spam. Descarta sem gravar nada.
  if (typeof body.empresaSite === 'string' && body.empresaSite.trim() !== '') {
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

  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (process.env.WAITLIST_WEBHOOK_TOKEN) {
      headers.Authorization = `Bearer ${process.env.WAITLIST_WEBHOOK_TOKEN}`;
    }
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      return NextResponse.json({ ok: false, error: 'waitlist_destination_failed' }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'waitlist_destination_failed' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
