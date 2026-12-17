import ListaEsperaForm from './lista-espera-form';

export default function Landing() {
  return (
    <main className="landing">
      <a className="skip-link" href="#lista-espera">
        Ir para a lista de espera
      </a>
      <header className="landing-nav">
        <div className="brand">
          <span className="logo">Z</span>
          <div>
            <strong>ZapLink Pro</strong>
            <small>CRM com WhatsApp</small>
          </div>
        </div>
        <nav aria-label="Navegação principal">
          <a href="#como-vai-funcionar">Como vai funcionar</a>
          <a href="#recursos">Recursos</a>
          <a href="#precos">Preços previstos</a>
          <a href="#faq">Perguntas</a>
          <a className="nav-cta" href="#lista-espera">
            Lista de espera
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <span className="hero-badge">Em breve · Lista de espera aberta</span>
          <h1>Conversas, leads e contatos do WhatsApp em uma tela só.</h1>
          <p>
            O ZapLink Pro está sendo feito para a pequena empresa que vende pelo WhatsApp e não quer
            perder cliente no meio das mensagens — sem CRM complicado e sem painel técnico.
          </p>
          <p className="hero-status">
            <strong>Em breve.</strong> Estamos finalizando o ZapLink Pro e concluindo as etapas da
            integração oficial com o WhatsApp e de aprovação da Meta. Entre na lista de espera para
            ser avisado da abertura do beta.
          </p>
          <div className="hero-actions">
            <a className="send hero-cta" href="#lista-espera">
              Entrar na lista de espera
            </a>
            <a className="hero-link" href="#como-vai-funcionar">
              Ver como vai funcionar
            </a>
          </div>
          <small>
            Sem data prometida e sem compromisso: quem entra na lista é avisado primeiro quando o
            beta abrir.
          </small>
        </div>

        <div className="hero-card" aria-label="Prévia da interface do ZapLink Pro">
          <div className="hero-card-head">
            <span className="avatar">A</span>
            <div>
              <strong>Ana Paula</strong>
              <small>Em conversa · janela de 24h aberta</small>
            </div>
            <span className="preview-chip">Prévia do produto</span>
          </div>
          <p className="bubble incoming">Oi! Vocês entregam amanhã?</p>
          <p className="bubble outgoing">Oi, Ana! Entregamos sim. Posso te passar as opções?</p>
          <div className="hero-lead">
            <span className="tag">Cliente em potencial</span>
            <span>Próximo passo: enviar proposta</span>
          </div>
          <div className="hero-funnel" aria-hidden="true">
            <span>Novo</span>
            <span className="active">Em conversa</span>
            <span>Proposta</span>
            <span>Cliente</span>
          </div>
        </div>
      </section>

      <section className="landing-section" aria-labelledby="problema-titulo">
        <p className="section-kicker">O problema</p>
        <h2 id="problema-titulo">Cliente chamando no WhatsApp não pode virar bagunça</h2>
        <div className="cards">
          <article>
            <strong>Lead perdido na conversa</strong>
            <p>
              A pessoa pediu preço, você respondeu correndo e depois ninguém lembra de fazer o
              retorno. Oportunidade boa morre no meio do histórico.
            </p>
          </article>
          <article>
            <strong>Atendimento espalhado</strong>
            <p>
              Um atende no celular, outro anota no papel, outro pergunta “alguém já falou com ela?”.
              Sem visão única, o cliente percebe a desorganização.
            </p>
          </article>
          <article>
            <strong>CRM complicado demais</strong>
            <p>
              Ferramenta cheia de tela, etapa e relatório que ninguém usa. Para quem vive no
              WhatsApp, organizar precisa ser tão simples quanto responder uma mensagem.
            </p>
          </article>
        </div>
        <p className="section-promise">
          A promessa do ZapLink Pro: <strong>organização sem tirar a simplicidade do WhatsApp
          Business</strong> — conversa, ficha do lead e funil lado a lado, numa tela só.
        </p>
      </section>

      <section id="como-vai-funcionar" className="landing-section" aria-labelledby="como-titulo">
        <p className="section-kicker">Como vai funcionar</p>
        <h2 id="como-titulo">Conectar vai ser simples — quando o beta abrir</h2>
        <div className="cards">
          <article>
            <strong>1. Conecte pelo fluxo oficial</strong>
            <p>
              A conexão do seu número será feita dentro do ZapLink Pro, pelo fluxo oficial da Meta.
              Você não vai precisar criar aplicativo nem mexer em painel técnico.
            </p>
          </article>
          <article>
            <strong>2. Mantenha seu número e o app</strong>
            <p>
              Para quem já usa o WhatsApp Business, a coexistência por QR Code está prevista: o
              mesmo número no celular e no CRM, sem trocar de número.
            </p>
          </article>
          <article>
            <strong>3. Atenda e acompanhe o funil</strong>
            <p>
              Responda conversas, etiquete contatos e mova cada lead de Novo até Cliente, com o
              histórico sempre à mão.
            </p>
          </article>
        </div>
      </section>

      <section id="recursos" className="landing-section" aria-labelledby="recursos-titulo">
        <p className="section-kicker">Recursos previstos</p>
        <h2 id="recursos-titulo">Tudo numa tela só</h2>
        <div className="cards">
          <article>
            <strong>Conversas organizadas</strong>
            <p>Busca rápida, respostas prontas e o histórico de cada cliente sempre à mão.</p>
          </article>
          <article>
            <strong>Funil simples</strong>
            <p>Novo, Em conversa, Proposta e Cliente. Nada de cinquenta etapas.</p>
          </article>
          <article>
            <strong>Ficha do lead</strong>
            <p>Valor, etiquetas, anotações e próximo passo ao lado do chat.</p>
          </article>
          <article>
            <strong>Equipe no mesmo número</strong>
            <p>Atendentes trabalhando juntos no mesmo WhatsApp, cada um com seu login.</p>
          </article>
          <article>
            <strong>Integração oficial</strong>
            <p>
              Conexão pela plataforma oficial do WhatsApp Business, com modelos de mensagem
              aprovados pela Meta.
            </p>
          </article>
          <article>
            <strong>Feito para o celular</strong>
            <p>Experiência pensada primeiro para quem atende pelo telefone, o dia todo.</p>
          </article>
        </div>
      </section>

      <section id="status" className="landing-section" aria-labelledby="status-titulo">
        <p className="section-kicker">Status do lançamento</p>
        <h2 id="status-titulo">Onde estamos, sem enrolação</h2>
        <ol className="timeline">
          <li className="current">
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <strong>Produto em desenvolvimento</strong>
              <p>Etapa atual: estamos finalizando o ZapLink Pro.</p>
            </div>
            <span className="timeline-state">Agora</span>
          </li>
          <li>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <strong>Integração oficial com o WhatsApp</strong>
              <p>Conexão facilitada pelo fluxo oficial da Meta, incluindo a coexistência por QR Code.</p>
            </div>
            <span className="timeline-state">Em preparação</span>
          </li>
          <li>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <strong>Aprovação da Meta</strong>
              <p>Etapa de revisão do aplicativo antes da abertura para clientes.</p>
            </div>
            <span className="timeline-state">Próxima etapa</span>
          </li>
          <li>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <strong>Beta fechado</strong>
              <p>Primeiras empresas convidadas a partir da lista de espera.</p>
            </div>
            <span className="timeline-state">Depois da aprovação</span>
          </li>
          <li>
            <span className="timeline-dot" aria-hidden="true" />
            <div>
              <strong>Lançamento</strong>
              <p>Abertura geral, ainda sem data anunciada.</p>
            </div>
            <span className="timeline-state">Sem data prometida</span>
          </li>
        </ol>
      </section>

      <section id="precos" className="landing-section pricing" aria-labelledby="precos-titulo">
        <p className="section-kicker">Preços previstos</p>
        <h2 id="precos-titulo">Preço transparente, sem surpresa</h2>
        <p>
          Estes são os valores <strong>previstos para o lançamento</strong>, ainda não é possível
          assinar. Você pagará a assinatura do ZapLink Pro pelo software; as mensagens do WhatsApp
          serão cobradas <strong>diretamente pela Meta</strong>, no cartão que você cadastrar com
          ela — sem margem escondida na nossa fatura. Mensagens recebidas dos seus clientes são
          gratuitas na Meta.
        </p>
        <div className="cards pricing-cards">
          <article>
            <strong>Essencial</strong>
            <p className="price">
              R$ 49<small>/mês</small>
            </p>
            <p>1 número de WhatsApp, até 2 usuários, conversas, funil, contatos e respostas rápidas.</p>
            <a className="price-cta" href="#lista-espera">
              Entrar na lista de espera
            </a>
          </article>
          <article className="featured">
            <strong>Profissional</strong>
            <p className="price">
              R$ 89<small>/mês</small>
            </p>
            <p>1 número, até 5 usuários, modelos aprovados, etiquetas e relatórios básicos.</p>
            <a className="price-cta" href="#lista-espera">
              Entrar na lista de espera
            </a>
          </article>
          <article>
            <strong>Equipe</strong>
            <p className="price">
              R$ 149<small>/mês</small>
            </p>
            <p>Até 2 números, até 10 usuários e suporte prioritário.</p>
            <a className="price-cta" href="#lista-espera">
              Entrar na lista de espera
            </a>
          </article>
        </div>
        <p className="pricing-note">
          Valores previstos, sujeitos a confirmação na abertura do beta. Quem estiver na lista de
          espera será avisado primeiro das condições de lançamento.
        </p>
      </section>

      <section id="faq" className="landing-section" aria-labelledby="faq-titulo">
        <p className="section-kicker">Perguntas frequentes</p>
        <h2 id="faq-titulo">O que você precisa saber agora</h2>
        <div className="faq">
          <details>
            <summary>Já posso usar o ZapLink Pro?</summary>
            <p>
              Ainda não. O produto está em fase final de desenvolvimento e nas etapas da integração
              oficial e de aprovação da Meta. Por enquanto, o caminho é entrar na lista de espera
              para ser avisado da abertura do beta.
            </p>
          </details>
          <details>
            <summary>Quando vai lançar?</summary>
            <p>
              Não vamos prometer uma data que depende também da aprovação da Meta. A lista de
              espera existe justamente para você ser avisado assim que o beta abrir, sem precisar
              ficar voltando aqui.
            </p>
          </details>
          <details>
            <summary>Vou precisar trocar de número?</summary>
            <p>
              A proposta é manter o seu número atual. Para quem já usa o WhatsApp Business, a
              coexistência por QR Code está prevista, mantendo o aplicativo no celular e o CRM no
              mesmo número.
            </p>
          </details>
          <details>
            <summary>Quem cobra as mensagens do WhatsApp?</summary>
            <p>
              A Meta cobra as mensagens diretamente de você, no cartão cadastrado com ela. O
              ZapLink Pro cobra apenas a assinatura do software, sem margem escondida sobre as
              mensagens.
            </p>
          </details>
          <details>
            <summary>Posso participar do beta?</summary>
            <p>
              Sim. As primeiras empresas serão convidadas a partir da lista de espera, conforme as
              vagas e o perfil de uso. Entrar na lista não gera cobrança nem compromisso.
            </p>
          </details>
        </div>
      </section>

      <section id="lista-espera" className="landing-section waitlist" aria-labelledby="lista-titulo">
        <div className="waitlist-copy">
          <p className="section-kicker">Lista de espera</p>
          <h2 id="lista-titulo">Seja avisado quando o beta abrir</h2>
          <p>
            Deixe seu contato e avisaremos sobre a abertura do beta fechado e do lançamento do
            ZapLink Pro. Sem spam, sem cobrança e sem compromisso — e você pode pedir a remoção dos
            seus dados quando quiser.
          </p>
        </div>
        <ListaEsperaForm />
      </section>

      <footer className="landing-footer">
        <div className="brand">
          <span className="logo">Z</span>
          <div>
            <strong>ZapLink Pro</strong>
            <small>Um produto Ridolfi Web</small>
          </div>
        </div>
        <nav aria-label="Links legais">
          <a href="/privacidade">Privacidade</a>
          <a href="/termos">Termos de uso</a>
          <a href="/exclusao-de-dados">Exclusão de dados</a>
        </nav>
        <small>
          © {new Date().getFullYear()} Ridolfi Web. WhatsApp é uma marca da Meta Platforms, Inc. O
          ZapLink Pro não é afiliado à Meta.
        </small>
      </footer>
    </main>
  );
}
