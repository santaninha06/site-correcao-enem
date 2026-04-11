import { useState } from 'react';

function getNotaCor(nota) {
  if (nota >= 800) return '#5ec27a';
  if (nota >= 600) return '#c9a84c';
  if (nota >= 400) return '#5ba3d0';
  return '#e05555';
}

function formatarData(iso) {
  const d = new Date(iso);
  const hoje = new Date();
  const ontem = new Date();
  ontem.setDate(hoje.getDate() - 1);

  if (d.toDateString() === hoje.toDateString()) {
    return 'Hoje ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  if (d.toDateString() === ontem.toDateString()) {
    return 'Ontem ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

export default function Sidebar({ historico, itemAtivo, onSelecionar, onNova, onLimpar }) {
  const [aberta, setAberta] = useState(true);
  const [confirmarLimpar, setConfirmarLimpar] = useState(false);

  return (
    <>
      {/* Botão toggle mobile */}
      <button
        className="sidebar-toggle"
        onClick={() => setAberta(!aberta)}
        title={aberta ? 'Fechar histórico' : 'Abrir histórico'}
      >
        {aberta ? '◀' : '▶'}
      </button>

      <aside className={`sidebar ${aberta ? 'aberta' : 'fechada'}`}>
        {/* Cabeçalho */}
        <div className="sidebar-header">
          <span className="sidebar-titulo">Histórico</span>
          <button className="btn-sidebar-nova" onClick={onNova} title="Nova redação">
            + Nova
          </button>
        </div>

        {/* Lista */}
        <div className="sidebar-lista">
          {historico.length === 0 && (
            <div className="sidebar-vazio">
              <p>Nenhuma correção ainda.</p>
              <p>Escreva sua redação e clique em Corrigir.</p>
            </div>
          )}

          {historico.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${itemAtivo === item.id ? 'ativo' : ''}`}
              onClick={() => onSelecionar(item)}
            >
              {/* Prévia do texto */}
              <p className="sidebar-previa">
                {item.redacao.trim().slice(0, 60)}
                {item.redacao.length > 60 ? '…' : ''}
              </p>

              {/* Nota + data */}
              <div className="sidebar-meta">
                <span
                  className="sidebar-nota"
                  style={{ color: getNotaCor(item.resultado.nota_geral) }}
                >
                  {item.resultado.nota_geral} pts
                </span>
                <span className="sidebar-data">{formatarData(item.data)}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Rodapé — limpar histórico */}
        {historico.length > 0 && (
          <div className="sidebar-footer">
            {confirmarLimpar ? (
              <div className="sidebar-confirmar">
                <span>Limpar tudo?</span>
                <button className="btn-sim" onClick={() => { onLimpar(); setConfirmarLimpar(false); }}>Sim</button>
                <button className="btn-nao" onClick={() => setConfirmarLimpar(false)}>Não</button>
              </div>
            ) : (
              <button
                className="btn-limpar-historico"
                onClick={() => setConfirmarLimpar(true)}
              >
                Limpar histórico
              </button>
            )}
          </div>
        )}
      </aside>
    </>
  );
}