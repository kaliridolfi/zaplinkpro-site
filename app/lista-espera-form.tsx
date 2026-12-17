'use client';

import { useState } from 'react';

type Fields = {
  nome: string;
  whatsapp: string;
  email: string;
  tipoNegocio: string;
  consentimento: boolean;
  empresaSite: string; // honeypot anti-spam: humanos não veem nem preenchem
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
    empresaSite: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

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
    try {
      const response = await fetch('/api/lista-espera', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const data = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (response.ok && data?.ok) {
        setStatus('success');
        setStatusMessage(
          'Cadastro recebido! Você entrou na lista de espera do ZapLink Pro e será avisado da abertura do beta.',
        );
        setFields({ nome: '', whatsapp: '', email: '', tipoNegocio: '', consentimento: false, empresaSite: '' });
        return;
      }
      // Falha fechada: nunca fingimos que o lead foi gravado.
      setStatus('error');
      setStatusMessage(
        'Ainda não conseguimos gravar seu cadastro, então ele NÃO foi registrado. Tente novamente em alguns instantes.',
      );
    } catch {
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
    <form className="waitlist-form" onSubmit={onSubmit} noValidate>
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

      {/* Honeypot: invisível para pessoas, preenchido por robôs de spam. */}
      <div className="honeypot" aria-hidden="true">
        <label>
          Não preencha este campo
          <input
            name="empresaSite"
            tabIndex={-1}
            autoComplete="off"
            value={fields.empresaSite}
            onChange={(e) => update('empresaSite', e.target.value)}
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
