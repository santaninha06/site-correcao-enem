const PLANOS = [
  {
    id: 'gratuito',
    nome: 'Gratuito',
    preco: 'R$ 0',
    periodo: 'para sempre',
    cor: 'plano-gray',
    descricao: 'Para quem quer experimentar',
    features: [
      '3 correções por mês',
      'Nota geral e por competência',
      'Comentários básicos',
      'Sugestões de melhoria',
    ],
    naoinclui: [
      'Histórico de redações',
      'Comparativo de evolução',
      'Suporte prioritário',
    ],
    cta: 'Começar grátis',
    destaque: false,
  },
  {
    id: 'basico',
    nome: 'Básico',
    preco: 'R$ 19',
    periodo: 'por mês',
    cor: 'plano-blue',
    descricao: 'Para estudantes que praticam regularmente',
    features: [
      '20 correções por mês',
      'Nota geral e por competência',
      'Comentários detalhados',
      'Sugestões de melhoria',
      'Histórico de 30 dias',
    ],
    naoinclui: [
      'Comparativo de evolução',
      'Suporte prioritário',
    ],
    cta: 'Assinar Básico',
    destaque: false,
  },
  {
    id: 'premium',
    nome: 'Premium',
    preco: 'R$ 39',
    periodo: 'por mês',
    cor: 'plano-gold',
    descricao: 'Para quem quer a melhor nota no ENEM',
    features: [
      '60 correções por mês',
      'Nota geral e por competência',
      'Análise aprofundada com exemplos',
      'Sugestões detalhadas com reescrita',
      'Histórico completo',
      'Comparativo de evolução',
      'Suporte por e-mail',
    ],
    naoinclui: [],
    cta: 'Assinar Premium',
    destaque: true,
  },
  {
    id: 'ilimitado',
    nome: 'Ilimitado',
    preco: 'R$ 69',
    periodo: 'por mês',
    cor: 'plano-purple',
    descricao: 'Para cursinhos e uso intensivo',
    features: [
      'Correções ilimitadas',
      'Tudo do plano Premium',
      'Acesso para até 3 usuários',
      'Dashboard de progresso',
      'Relatório mensal em PDF',
      'Suporte prioritário via WhatsApp',
    ],
    naoinclui: [],
    cta: 'Assinar Ilimitado',
    destaque: false,
  },
];

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{flexShrink:0,marginTop:'2px'}}>
      <circle cx="7" cy="7" r="7" fill="rgba(94,194,122,0.2)"/>
      <path d="M4 7l2 2 4-4" stroke="#5ec27a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{flexShrink:0,marginTop:'2px'}}>
      <circle cx="7" cy="7" r="7" fill="rgba(255,255,255,0.05)"/>
      <path d="M5 5l4 4M9 5l-4 4" stroke="#555" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export default function PaginaPlanos({ usuario, onLoginClick }) {
  const handleAssinar = (plano) => {
    if (!usuario) { onLoginClick(); return; }
    // Aqui você integra com Stripe, Hotmart, PagSeguro etc.
    alert(`Redirecionando para pagamento do plano ${plano.nome}...`);
  };

  return (
    <div className="planos-page">
      <div className="planos-header">
        <div className="logo-badge">Planos & Preços</div>
        <h1 className="planos-title">
          Escolha seu plano<br />
          <span>e turbine sua nota</span>
        </h1>
        <p className="planos-sub">
          Cancele quando quiser · Sem taxa de adesão · Pagamento seguro
        </p>
      </div>

      <div className="planos-grid">
        {PLANOS.map((plano) => (
          <div
            key={plano.id}
            className={`plano-card ${plano.destaque ? 'destaque' : ''} ${plano.cor}`}
          >
            {plano.destaque && (
              <div className="plano-tag">Mais popular</div>
            )}
            <div className="plano-top">
              <p className="plano-nome">{plano.nome}</p>
              <p className="plano-desc">{plano.descricao}</p>
              <div className="plano-preco">
                <span className="preco-valor">{plano.preco}</span>
                <span className="preco-periodo">/{plano.periodo}</span>
              </div>
            </div>

            <div className="plano-divider" />

            <ul className="plano-features">
              {plano.features.map((f, i) => (
                <li key={i}><CheckIcon /><span>{f}</span></li>
              ))}
              {plano.naoinclui.map((f, i) => (
                <li key={'x'+i} className="nao-inclui"><XIcon /><span>{f}</span></li>
              ))}
            </ul>

            <button
              className={`btn-plano ${plano.destaque ? 'btn-plano-destaque' : ''}`}
              onClick={() => handleAssinar(plano)}
            >
              {!usuario && plano.id !== 'gratuito' ? 'Entrar para assinar' : plano.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="planos-faq">
        <h2 className="faq-title">Perguntas frequentes</h2>
        {[
          ['Posso cancelar a qualquer momento?', 'Sim. Sem fidelidade, sem multa. Basta cancelar pelo painel e o acesso continua até o fim do período pago.'],
          ['As correções são feitas por IA ou humanos?', 'Por IA avançada , calibrada para os critérios oficiais do INEP/ENEM.'],
          ['Como funciona o plano gratuito?', 'Você ganha 3 correções por mês sem precisar de cartão. Ideal para testar o sistema.'],
          ['Posso mudar de plano depois?', 'Sim. Você pode fazer upgrade ou downgrade a qualquer momento pelo seu painel.'],
        ].map(([q, a], i) => (
          <details key={i} className="faq-item">
            <summary className="faq-q">{q}</summary>
            <p className="faq-a">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}