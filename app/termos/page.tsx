
export const metadata = { title: 'Termos de Uso — ZapLink Pro' };

export default function Page() {
  return (
    <main className="legal">
      <header className="landing-nav">
        <a className="brand" href="/"><span className="logo">Z</span><div><strong>ZapLink Pro</strong><small>CRM com WhatsApp</small></div></a>
        <nav><a href="/privacidade">Privacidade</a><a href="/termos">Termos</a><a className="nav-cta" href="https://app.zaplinkpro.com.br">Entrar</a></nav>
      </header>
      <article className="legal-body">
        <h1>Termos de Uso</h1>
        <p className="legal-updated">Última atualização: 14 de dezembro de 2026</p>
        <section><h2>1. O serviço</h2><p>O ZapLink Pro é um software de CRM com WhatsApp operado pela Ridolfi Web (razão social LUCIANO MISSIANI RIDOLFI), que permite organizar conversas, leads e contatos e atender clientes usando a API oficial do WhatsApp (Meta). Ao criar uma conta ou usar o serviço, você concorda com estes termos e com a Política de Privacidade.</p></section>
        <section><h2>2. Conta e responsabilidade</h2><p>Você é responsável pelas informações da sua conta, pelos usuários que convidar e por manter suas credenciais em sigilo. Avise-nos imediatamente sobre qualquer uso não autorizado.</p><p>Você deve ter capacidade legal para contratar em nome da sua empresa e manter seus dados cadastrais atualizados.</p></section>
        <section><h2>3. Conexão com o WhatsApp</h2><p>A conexão é feita pelo fluxo oficial da Meta (Embedded Signup). O número, a conta de WhatsApp e o portfólio empresarial são seus; o ZapLink Pro acessa esses ativos somente com a sua autorização, que pode ser revogada por você na Meta.</p><p>O uso do WhatsApp deve respeitar os termos e políticas da Meta, incluindo regras de mensagens, templates, janela de atendimento de 24 horas e qualidade do número. Violações podem levar a limitações ou banimento pela Meta, fora do nosso controle.</p><p>É proibido usar o serviço para spam, mensagens não solicitadas em massa, conteúdo ilegal, fraudulento ou que viole direitos de terceiros.</p></section>
        <section><h2>4. Preços e pagamento</h2><p>A assinatura do ZapLink Pro remunera apenas o software, conforme o plano contratado. As mensagens do WhatsApp são cobradas diretamente pela Meta, no cartão que você cadastra com ela, pelos preços da tabela vigente da Meta.</p><p>Períodos de teste, quando oferecidos, seguem as condições apresentadas na contratação. A falta de pagamento da assinatura pode suspender o acesso ao sistema, sem afetar sua conta ou número na Meta.</p><p>Você pode cancelar a assinatura a qualquer momento; o cancelamento vale para os próximos ciclos, sem reembolso proporcional de períodos já utilizados, salvo disposição legal em contrário.</p></section>
        <section><h2>5. Seus dados e conteúdo</h2><p>Os dados dos seus contatos, leads e conversas são seus. Concedemos a você as ferramentas para acessá-los e exportá-los conforme os recursos do plano contratado.</p><p>Você é responsável pela base legal do tratamento dos dados dos seus clientes e pelo conteúdo das mensagens enviadas pela sua equipe.</p></section>
        <section><h2>6. Disponibilidade e suporte</h2><p>Trabalhamos para manter o serviço disponível e seguro, mas ele pode passar por manutenções e interrupções, inclusive por falhas de terceiros como a Meta e provedores de infraestrutura. Não garantimos disponibilidade ininterrupta.</p><p>O suporte é prestado pelos canais indicados no site, em horário comercial, salvo plano com condição diversa.</p></section>
        <section><h2>7. Limitação de responsabilidade</h2><p>Na máxima extensão permitida pela lei, a Ridolfi Web não responde por lucros cessantes, perda de oportunidades ou danos indiretos decorrentes do uso do serviço, de decisões da Meta sobre sua conta ou número, ou de conteúdo enviado por você e sua equipe.</p><p>Nada nestes termos limita direitos que a legislação de defesa do consumidor ou outra norma aplicável garanta a você.</p></section>
        <section><h2>8. Suspensão e encerramento</h2><p>Podemos suspender ou encerrar contas que violem estes termos, as políticas da Meta ou a legislação, ou que coloquem o serviço e outros clientes em risco, com aviso prévio sempre que possível.</p><p>Você pode encerrar sua conta a qualquer momento e solicitar a exclusão dos dados conforme zaplinkpro.com.br/exclusao-de-dados.</p></section>
        <section><h2>9. Propriedade intelectual</h2><p>O software, a marca ZapLink Pro e os materiais do serviço pertencem à Ridolfi Web ou a seus licenciadores. Estes termos não transferem nenhum direito de propriedade intelectual além do uso do serviço conforme contratado.</p><p>WhatsApp é uma marca da Meta Platforms, Inc. O ZapLink Pro não é afiliado à Meta.</p></section>
        <section><h2>10. Alterações e lei aplicável</h2><p>Podemos atualizar estes termos; a versão vigente estará nesta página, com data de atualização, e mudanças relevantes serão comunicadas. O uso contínuo após a vigência significa concordância com a nova versão.</p><p>Estes termos são regidos pela legislação brasileira. Fica eleito o foro do domicílio do consumidor, quando aplicável, ou o da sede da Ridolfi Web nos demais casos.</p><p>Contato: contato@zaplinkpro.com.br.</p></section>
      </article>
      <footer className="landing-footer">
        <small>© {new Date().getFullYear()} Ridolfi Web · <a href="mailto:contato@zaplinkpro.com.br">contato@zaplinkpro.com.br</a></small>
      </footer>
    </main>
  );
}
