'use client';

import { useRef, useState } from 'react';

type Fields = {
  nome: string;
  whatsapp: string;
  email: string;
  tipoNegocio: string;
  consentimento: boolean;
  // Honeypot anti-spam: humanos não veem nem preenchem. Nome neutro de
  // propósito: o nome antigo era preenchido pelo autofill do navegador
  // e descartou um cadastro real em 2026-12-16.
  campoExtra7: string;
};

type Errors = Partial<Record<'nome' | 'whatsapp' | 'email' | 'tipoNegocio' | 'consentimento', string>>;

const TIPOS = [
  'Loja / varejo',
  'Serviços',
  'Clínica / saúde',
  'Alimentação',
  'Imobiliária',
  'Educação',
  'Outro',
];

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (f.nome.trim().length < 2) errors.nome = 'Informe seu nome.';
  const digits = f.whatsapp.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD, por exemplo (19) 99999-9999.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (!TIPOS.includes(f.tipoNegocio)) errors.tipoNegocio = 'Selecione o tipo do seu negócio.';
  if (!f.consentimento) {
    errors.consentimento = 'É preciso autorizar o contato sobre o lançamento para entrar na lista.';
  }
  return errors;
}

export default function ListaEsperaForm() {
  const [fields, setFields] = useState<Fields>({
    nome: '',
    whatsapp: '',
    email: '',
    tipoNegocio: '',
    consentimento: false,
    campoExtra7: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const warmedRef = useRef(false);

  // Acorda o destino da lista (Apps Script) já no primeiro foco, enquanto
  // a pessoa preenche: o envio encontra o destino quente e confirma em
  // poucos segundos, em vez de pagar a "partida a frio" no clique final.
  function warmUp() {
    if (warmedRef.current) return;
    warmedRef.current = true;
    fetch('/api/lista-espera', { method: 'GET', keepalive: true }).catch(() => {
      // Best-effort: se falhar, o envio segue o caminho normal.
    });
  }

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status === 'error') setStatus('idle');
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const validation = validate(fields);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setStatus('error');
      setStatusMessage('Confira os campos destacados e tente de novo.');
      return;
    }

    setStatus('sending');
    setStatusMessage('Enviando seu cadastro…');
    // Se passar de alguns segundos, tranquiliza em vez de parecer travado.
    const slowTimer = setTimeout(() => {
      setStatusMessage('Confirmando seu cadastro, só mais alguns segundos. Não feche a página…');
    }, 4000);
    try {
      const response = await fetch('/api/lista-espera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;
      clearTimeout(slowTimer);
      if (response.ok && data?.ok) {
        setStatus('success');
        setStatusMessage(
          'Cadastro recebido! Você entrou na lista de espera do ZapLink Pro e será avisado da abertura do beta.',
        );
        setFields({ nome: '', whatsapp: '', email: '', tipoNegocio: '', consentimento: false, campoExtra7: '' });
        return;
      }
      // Timeout é ambíguo: pode ter gravado e só a confirmação atrasou.
      // Não afirmamos nem sucesso nem que não registrou; pedimos uma
      // pausa antes de reenviar para não duplicar o cadastro.
      if (data?.error === 'waitlist_timeout_unknown') {
        setStatus('error');
        setStatusMessage(
          'A confirmação demorou mais que o normal e não conseguimos confirmar aqui. Seu cadastro pode já ter sido registrado, então aguarde um minuto antes de tentar de novo para não duplicar.',
        );
        return;
      }
      // Falha fechada: nunca fingimos que o lead foi gravado.
      setStatus('error');
      setStatusMessage(
        'Ainda não conseguimos gravar seu cadastro, então ele NÃO foi registrado. Tente novamente em alguns instantes.',
      );
    } catch {
      clearTimeout(slowTimer);
      setStatus('error');
      setStatusMessage(
        'Não foi possível enviar agora e seu cadastro NÃO foi registrado. Confira sua conexão e tente de novo.',
      );
    }
  }

  if (status === 'success') {
    return (
      <div className="waitlist-success" role="status">
        <strong>Você está na lista! 🎉</strong>
        <p>{statusMessage}</p>
        <p>Sem spam: usaremos seus dados só para avisar sobre o beta e o lançamento do ZapLink Pro.</p>
      </div>
    );
  }

  return (
    <form className="waitlist-form" onSubmit={onSubmit} onFocus={warmUp} noValidate>
      <div className="waitlist-grid">
        <label>
          Seu nome
          <input
            name="nome"
            autoComplete="name"
            value={fields.nome}
            onChange={(e) => update('nome', e.target.value)}
            aria-invalid={Boolean(errors.nome)}
            aria-describedby={errors.nome ? 'erro-nome' : undefined}
            placeholder="Como podemos te chamar?"
          />
          {errors.nome && (
            <span className="field-error" id="erro-nome">
              {errors.nome}
            </span>
          )}
        </label>

        <label>
          WhatsApp com DDD
          <input
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={fields.whatsapp}
            onChange={(e) => update('whatsapp', e.target.value)}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? 'erro-whatsapp' : undefined}
            placeholder="(19) 99999-9999"
          />
          {errors.whatsapp && (
            <span className="field-error" id="erro-whatsapp">
              {errors.whatsapp}
            </span>
          )}
        </label>

        <label>
          E-mail
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'erro-email' : undefined}
            placeholder="voce@suaempresa.com.br"
          />
          {errors.email && (
            <span className="field-error" id="erro-email">
              {errors.email}
            </span>
          )}
        </label>

        <label>
          Tipo de negócio
          <select
            name="tipoNegocio"
            value={fields.tipoNegocio}
            onChange={(e) => update('tipoNegocio', e.target.value)}
            aria-invalid={Boolean(errors.tipoNegocio)}
            aria-describedby={errors.tipoNegocio ? 'erro-tipo' : undefined}
          >
            <option value="">Selecione…</option>
            {TIPOS.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo}
              </option>
            ))}
          </select>
          {errors.tipoNegocio && (
            <span className="field-error" id="erro-tipo">
              {errors.tipoNegocio}
            </span>
          )}
        </label>
      </div>

      {/* Honeypot: invisível para pessoas, preenchido por robôs de spam.
          Nome neutro + ignore de gerenciadores para o autofill não
          preencher por engano e descartar um cadastro real. */}
      <div className="honeypot" aria-hidden="true">
        <label>
          campoExtra7
          <input
            name="campoExtra7"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
            value={fields.campoExtra7}
            onChange={(e) => update('campoExtra7', e.target.value)}
          />
        </label>
      </div>

      <label className="consent">
        <input
          type="checkbox"
          name="consentimento"
          checked={fields.consentimento}
          onChange={(e) => update('consentimento', e.target.checked)}
          aria-invalid={Boolean(errors.consentimento)}
          aria-describedby={errors.consentimento ? 'erro-consentimento' : undefined}
        />
        <span>
          Autorizo a Ridolfi Web a usar meu nome, WhatsApp e e-mail para me avisar sobre o beta e o
          lançamento do ZapLink Pro, conforme a <a href="/privacidade">Política de Privacidade</a>.
        </span>
      </label>
      {errors.consentimento && (
        <span className="field-error" id="erro-consentimento">
          {errors.consentimento}
        </span>
      )}

      <button type="submit" className="waitlist-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando…' : 'Entrar na lista de espera'}
      </button>

      <p className={`form-status ${status}`} role="status" aria-live="polite">
        {statusMessage}
      </p>
      <small className="waitlist-note">
        Sem spam e sem compromisso. Você pode pedir a remoção dos seus dados a qualquer momento.
      </small>
    </form>
  );
}
