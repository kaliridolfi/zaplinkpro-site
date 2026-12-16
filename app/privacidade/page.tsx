
export const metadata = { title: 'Política de Privacidade — ZapLink Pro' };

export default function Page() {
  return (
    <main className="legal">
      <header className="landing-nav">
        <a className="brand" href="/"><span className="logo">Z</span><div><strong>ZapLink Pro</strong><small>CRM com WhatsApp</small></div></a>
        <nav><a href="/privacidade">Privacidade</a><a href="/termos">Termos</a><a className="nav-cta" href="/#lista-espera">Lista de espera</a></nav>
      </header>
      <article className="legal-body">
        <h1>Política de Privacidade</h1>
        <p className="legal-updated">Última atualização: 16 de dezembro de 2026</p>
        <section><h2>1. Quem somos</h2><p>O ZapLink Pro é um sistema de CRM com WhatsApp operado pela Ridolfi Web (razão social LUCIANO MISSIANI RIDOLFI), disponível em zaplinkpro.com.br. Esta política explica, em linguagem simples, quais dados coletamos, por que coletamos e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD).</p><p>Contato sobre privacidade: contato@zaplinkpro.com.br.</p></section>
        <section><h2>2. Quais dados coletamos</h2><p>Dados da sua conta: nome, email, empresa, usuários da sua equipe e senha armazenada de forma criptografada (hash).</p><p>Dados que você cadastra no CRM: contatos, leads, etiquetas, valores, anotações e próximos passos.</p><p>Dados de conversas do WhatsApp: número de telefone, nome exibido, mensagens trocadas, mídias, horários e status de entrega e leitura, recebidos por meio da API oficial do WhatsApp (Meta).</p><p>Dados da lista de espera: se você se cadastrar para ser avisado do lançamento, coletamos nome, número de WhatsApp, email e tipo de negócio, com o seu consentimento, apenas para avisar sobre o beta e o lançamento do ZapLink Pro. Você pode pedir a remoção desses dados a qualquer momento pelo email de contato desta política.</p><p>Dados técnicos: registros de acesso, endereço IP, navegador e eventos de uso necessários para segurança e funcionamento do serviço.</p><p>Dados de pagamento da assinatura do software são processados pelo provedor de pagamentos; não armazenamos o número completo do seu cartão. As mensagens do WhatsApp são cobradas diretamente pela Meta, no cartão que você cadastra com ela.</p></section>
        <section><h2>3. Para que usamos os dados</h2><p>Prestar o serviço: conectar seu WhatsApp oficial, exibir conversas, organizar leads e permitir o atendimento pela sua equipe.</p><p>Segurança: autenticação, prevenção de fraude e abuso, e registros de auditoria de envios.</p><p>Lista de espera: avisar as pessoas cadastradas sobre a abertura do beta e do lançamento, sem usar esses dados para outras finalidades de marketing sem novo consentimento.</p><p>Suporte e comunicação: responder solicitações, avisar sobre mudanças relevantes e enviar informações sobre a sua conta.</p><p>Melhoria do produto: estatísticas agregadas de uso, sem vender dados pessoais a terceiros.</p></section>
        <section><h2>4. Papéis no tratamento (LGPD)</h2><p>Em relação aos dados da sua conta e do uso do sistema, a Ridolfi Web atua como controladora. Em relação aos dados dos seus clientes e leads que você cadastra e das conversas que você mantém com eles, você é o controlador e a Ridolfi Web atua como operadora, tratando os dados apenas para prestar o serviço contratado.</p><p>Você é responsável por ter base legal para contatar seus clientes pelo WhatsApp e por respeitar as políticas da Meta e a legislação aplicável.</p></section>
        <section><h2>5. Compartilhamento</h2><p>Compartilhamos dados apenas com quem é necessário para o serviço funcionar: a Meta (WhatsApp Business Platform), provedores de hospedagem e infraestrutura, provedor de pagamentos da assinatura e ferramentas de suporte e email.</p><p>Não vendemos dados pessoais. Podemos divulgar dados quando exigido por lei ou ordem de autoridade competente.</p></section>
        <section><h2>6. Retenção e exclusão</h2><p>Mantemos os dados enquanto sua conta estiver ativa e pelo prazo necessário para cumprir obrigações legais, resolver disputas e manter registros de segurança.</p><p>Você pode solicitar a exclusão da conta e dos dados a qualquer momento, conforme as instruções em zaplinkpro.com.br/exclusao-de-dados. Após a exclusão, removemos ou anonimizamos os dados, exceto o que a lei exigir manter.</p></section>
        <section><h2>7. Seus direitos</h2><p>Você pode solicitar confirmação do tratamento, acesso, correção, anonimização, portabilidade e exclusão dos seus dados pessoais, além de revogar consentimentos, pelo email contato@zaplinkpro.com.br. Responderemos nos prazos da LGPD.</p><p>Titulares que conversaram com uma empresa cliente do ZapLink Pro devem, em regra, exercer seus direitos junto àquela empresa, que é a controladora dos dados da conversa.</p></section>
        <section><h2>8. Segurança</h2><p>Usamos conexão criptografada (HTTPS), senhas com hash, isolamento de dados por empresa, tokens de integração criptografados e controle de acesso por usuário. Nenhum sistema é totalmente imune, mas trabalhamos para proteger seus dados com medidas técnicas e organizacionais adequadas.</p></section>
        <section><h2>9. Cookies</h2><p>Usamos apenas cookies e armazenamento local essenciais para login e funcionamento do sistema. Se passarmos a usar cookies de análise ou marketing, esta política será atualizada e, quando exigido, pediremos seu consentimento.</p></section>
        <section><h2>10. Alterações desta política</h2><p>Podemos atualizar esta política para refletir mudanças no serviço ou na legislação. A versão vigente estará sempre nesta página, com a data de atualização. Mudanças relevantes serão comunicadas aos clientes.</p></section>
      </article>
      <footer className="landing-footer">
        <small>© {new Date().getFullYear()} Ridolfi Web · <a href="mailto:contato@zaplinkpro.com.br">contato@zaplinkpro.com.br</a></small>
      </footer>
    </main>
  );
}
