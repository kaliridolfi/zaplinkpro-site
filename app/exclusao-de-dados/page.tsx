
export const metadata = { title: 'Exclusão de Dados — ZapLink Pro' };

export default function Page() {
  return (
    <main className="legal">
      <header className="landing-nav">
        <a className="brand" href="/"><span className="logo">Z</span><div><strong>ZapLink Pro</strong><small>CRM com WhatsApp</small></div></a>
        <nav><a href="/privacidade">Privacidade</a><a href="/termos">Termos</a><a className="nav-cta" href="https://app.zaplinkpro.com.br">Entrar</a></nav>
      </header>
      <article className="legal-body">
        <h1>Exclusão de Dados</h1>
        <p className="legal-updated">Última atualização: 14 de dezembro de 2026</p>
        <section><h2>Como excluir sua conta e seus dados</h2><p>Para excluir sua conta do ZapLink Pro e os dados pessoais associados, envie um email para contato@zaplinkpro.com.br a partir do email cadastrado na conta, com o assunto “Exclusão de dados”.</p><p>Podemos pedir uma confirmação simples de identidade para proteger sua conta. Confirmada a solicitação, excluiremos ou anonimizaremos os dados da conta, contatos, leads e conversas armazenados no ZapLink Pro em até 30 dias, exceto registros que a lei obrigue manter, como dados fiscais e registros de segurança pelo prazo legal.</p></section>
        <section><h2>O que acontece com seu WhatsApp</h2><p>A exclusão no ZapLink Pro não apaga sua conta, número ou conversas na Meta/WhatsApp, que são seus e continuam sob seu controle. Para revogar o acesso do ZapLink Pro ao seu WhatsApp, desconecte pelo aplicativo WhatsApp Business (Configurações, Conta, Plataforma comercial) ou remova o aplicativo nas configurações da sua conta Meta.</p><p>As cobranças de mensagens feitas pela Meta são tratadas diretamente com a Meta.</p></section>
        <section><h2>Dados de clientes das empresas usuárias</h2><p>Se você conversou com uma empresa que usa o ZapLink Pro e quer excluir seus dados, solicite diretamente àquela empresa, que é a controladora dos dados da conversa. Se precisar de ajuda para identificar o canal, escreva para contato@zaplinkpro.com.br.</p></section>
      </article>
      <footer className="landing-footer">
        <small>© {new Date().getFullYear()} Ridolfi Web · <a href="mailto:contato@zaplinkpro.com.br">contato@zaplinkpro.com.br</a></small>
      </footer>
    </main>
  );
}
