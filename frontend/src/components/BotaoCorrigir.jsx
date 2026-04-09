export default function BotaoCorrigir({ onClick, disabled }) {
  return (
    <button
      className="btn-corrigir"
      onClick={onClick}
      disabled={disabled}
      title={disabled ? 'Digite pelo menos 50 palavras para corrigir' : 'Corrigir com IA'}
    >
      Corrigir Redação com IA
    </button>
  );
}