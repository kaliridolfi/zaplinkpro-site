
export default function Landing() {
  return (
    <main className="landing">
      <header className="landing-nav">
        <div className="brand"><span className="logo">Z</span><div><strong>ZapLink Pro</strong><small>CRM com WhatsApp</small></div></div>
        <nav>
          <a href="#como-funciona">Como funciona</a>
          <a href="#recursos">Recursos</a>
          <a href="#precos">Preços</a>
          <a className="nav-cta" href="https://app.zaplinkpro.com.br">Entrar</a>
        </nav>
      </header>

      <section className="hero">
        <div>
          <span className="hero-badge">WhatsApp oficial · sem risco de banimento</span>
          <h1>Organize seu WhatsApp sem complicação.</h1>
          <p>Conversas, leads e contatos em uma tela só, feita para o usuário comum não se perder. Conecte seu número em poucos minutos, direto pelo ZapLink Pro.</p>
          <div className="hero-actions">
            <a className="send hero-cta" href="https://app.zaplinkpro.com.br">Começar agora</a>
            <a className="hero-link" href="#como-funciona">Ver como funciona</a>
          </div>
          <small>Quem já usa o WhatsApp Business conecta escaneando o QR Code e continua usando o app no celular.</small>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="hero-card-head"><span className="avatar">A</span><div><strong>Ana Paula</strong><small>Em conversa · janela de 24h aberta</small></div></div>
          <p className="bubble incoming">Oi! Vocês entregam amanhã?</p>
          <p className="bubble outgoing">Oi, Ana! Entregamos sim. Posso te passar as opções?</p>
          <div className="hero-funnel"><span>Novo</span><span className="active">Em conversa</span><span>Proposta</span><span>Cliente</span></div>
        </div>
      </section>

      <section id="como-funciona" className="landing-section">
        <h2>Conectar é simples</h2>
        <div className="cards">
          <article><strong>1. Clique em conectar</strong><p>Dentro do ZapLink Pro, sem criar aplicativo na Meta e sem mexer em painel técnico.</p></article>
          <article><strong>2. Confirme seu número</strong><p>Já usa o WhatsApp Business? Escaneie o QR Code e use o mesmo número no celular e no CRM. Número novo confirma por SMS ou ligação.</p></article>
          <article><strong>3. Atenda e organize</strong><p>Responda conversas, acompanhe o funil e nunca perca um lead no meio das mensagens.</p></article>
        </div>
      </section>

      <section id="recursos" className="landing-section">
        <h2>Tudo numa tela só</h2>
        <div className="cards">
          <article><strong>Conversas organizadas</strong><p>Busca rápida, respostas prontas e o histórico sempre à mão.</p></article>
          <article><strong>Funil simples</strong><p>Novo, Em conversa, Proposta e Cliente. Nada de cinquenta etapas.</p></article>
          <article><strong>Ficha do lead</strong><p>Valor, etiquetas, anotações e próximo passo ao lado do chat.</p></article>
          <article><strong>Equipe no mesmo número</strong><p>Atendentes trabalhando juntos, cada um com seu login.</p></article>
          <article><strong>API oficial da Meta</strong><p>Conexão oficial do WhatsApp, com templates aprovados e qualidade do número protegida.</p></article>
          <article><strong>Funciona no celular</strong><p>Experiência pensada primeiro para quem vive no telefone.</p></article>
        </div>
      </section>

      <section id="precos" className="landing-section pricing">
        <h2>Preço transparente, sem surpresa</h2>
        <p>Você paga a assinatura do ZapLink Pro pelo software. As mensagens do WhatsApp são cobradas <strong>diretamente pela Meta</strong>, no cartão que você cadastra com ela — sem margem escondida e sem surpresa na nossa fatura. Mensagens recebidas dos seus clientes são gratuitas na Meta.</p>
        <div className="cards pricing-cards">
          <article>
            <strong>Essencial</strong>
            <p className="price">R$ 49<small>/mês</small></p>
            <p>1 número de WhatsApp, até 2 usuários, conversas, funil, contatos e respostas rápidas.</p>
          </article>
          <article className="featured">
            <strong>Profissional</strong>
            <p className="price">R$ 89<small>/mês</small></p>
            <p>1 número, até 5 usuários, templates aprovados, etiquetas e relatórios básicos.</p>
          </article>
          <article>
            <strong>Equipe</strong>
            <p className="price">R$ 149<small>/mês</small></p>
            <p>Até 2 números, até 10 usuários e suporte prioritário.</p>
          </article>
        </div>
        <p className="pricing-note">Preço de fundador para os primeiros 30 clientes, travado enquanto a assinatura estiver ativa. 14 dias grátis para testar, sem cartão. No plano anual, 2 meses grátis.</p>
      </section>

      <footer className="landing-footer">
        <div className="brand"><span className="logo">Z</span><div><strong>ZapLink Pro</strong><small>Um produto Ridolfi Web</small></div></div>
        <nav>
          <a href="/privacidade">Privacidade</a>
          <a href="/termos">Termos de uso</a>
          <a href="/exclusao-de-dados">Exclusão de dados</a>
          <a href="mailto:contato@zaplinkpro.com.br">contato@zaplinkpro.com.br</a>
        </nav>
        <small>© {new Date().getFullYear()} Ridolfi Web. WhatsApp é uma marca da Meta Platforms, Inc. O ZapLink Pro não é afiliado à Meta.</small>
      </footer>
    </main>
  );
}
