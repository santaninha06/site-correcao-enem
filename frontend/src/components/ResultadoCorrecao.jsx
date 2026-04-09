const COMPETENCIAS = [
  { key: 'norma',        label: 'Norma Padrão da Língua Portuguesa',                    num: 1 },
  { key: 'tema',         label: 'Compreensão da Proposta de Redação e Tema',             num: 2 },
  { key: 'argumentacao', label: 'Seleção, Relação e Organização das Informações',        num: 3 },
  { key: 'coesao',       label: 'Conhecimento dos Mecanismos Linguísticos (Coesão)',     num: 4 },
  { key: 'intervencao',  label: 'Proposta de Intervenção Social',                        num: 5 },
];

function getNotaLabel(nota) {
  if (nota >= 800) return { label: 'Excelente',        cls: 'badge-excelente' };
  if (nota >= 600) return { label: 'Bom',              cls: 'badge-bom'       };
  if (nota >= 400) return { label: 'Regular',          cls: 'badge-regular'   };
  return              { label: 'Precisa Melhorar', cls: 'badge-fraco'     };
}

function getBarColor(nota) {
  if (nota >= 160) return '#5ec27a';
  if (nota >= 120) return '#c9a84c';
  if (nota >= 80)  return '#5ba3d0';
  return '#e05555';
}

function CompetenciaItem({ comp, nota }) {
  const pct = (nota / 200) * 100;
  return (
    <div className="comp-item">
      <div className="comp-num">{comp.num}</div>
      <div className="comp-info">
        <p className="comp-name">{comp.label}</p>
        <div className="comp-bar-track">
          <div className="comp-bar-fill" style={{ width: `${pct}%`, background: getBarColor(nota) }} />
        </div>
      </div>
      <div className="comp-score">
        {nota}<span className="score-max">/200</span>
      </div>
    </div>
  );
}

export default function ResultadoCorrecao({ resultado, onNova }) {
  const { nota_geral, competencias, pontos_fortes, pontos_fracos, sugestoes, comentario_geral } = resultado;
  const { label, cls } = getNotaLabel(nota_geral);

  return (
    <div className="resultado-container">

      <div className="card nota-hero-card">
        <div className="nota-numero">{nota_geral}</div>
        <div className="nota-rotulo">Nota Final <span>/1000</span></div>
        <div className={`nota-badge ${cls}`}>{label}</div>
        {comentario_geral && (
          <p className="comentario-geral">{comentario_geral}</p>
        )}
      </div>

      <div className="card">
        <h2 className="section-title">Notas por Competência</h2>
        <div className="competencias-lista">
          {COMPETENCIAS.map((comp) => (
            <CompetenciaItem key={comp.key} comp={comp} nota={competencias[comp.key] || 0} />
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="section-title">Análise Detalhada</h2>
        {pontos_fortes?.length > 0 && (
          <div className="analise-bloco">
            <h3 className="analise-subtitulo positivo">Pontos Fortes</h3>
            {pontos_fortes.map((p, i) => (
              <div key={i} className="comentario-item positivo">{p}</div>
            ))}
          </div>
        )}
        {pontos_fracos?.length > 0 && (
          <div className="analise-bloco">
            <h3 className="analise-subtitulo negativo">Pontos a Melhorar</h3>
            {pontos_fracos.map((p, i) => (
              <div key={i} className="comentario-item negativo">{p}</div>
            ))}
          </div>
        )}
      </div>

      {sugestoes?.length > 0 && (
        <div className="card">
          <h2 className="section-title">Sugestões de Melhoria</h2>
          <ul className="sugestoes-lista">
            {sugestoes.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      <button className="btn-nova" onClick={onNova}>
        Corrigir outra redação
      </button>
    </div>
  );
}