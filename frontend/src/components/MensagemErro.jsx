export default function MensagemErro({ mensagem, onTentar }) {
  return (
    <div className="error-container">
      <div className="error-icon">!</div>
      <div className="error-content">
        <p className="error-title">Ocorreu um erro</p>
        <p className="error-msg">{mensagem}</p>
      </div>
      {onTentar && (
        <button className="btn-tentar" onClick={onTentar}>
          Tentar novamente
        </button>
      )}
    </div>
  );
}