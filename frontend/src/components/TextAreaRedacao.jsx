import { useMemo } from 'react';

export default function TextAreaRedacao({ value, onChange, disabled }) {
  const { palavras, status } = useMemo(() => {
    const n = value.trim().split(/\s+/).filter(Boolean).length;
    let status = 'neutro';
    if (n > 0 && n < 150) status = 'baixo';
    else if (n >= 150 && n <= 350) status = 'ideal';
    else if (n > 350) status = 'alto';
    return { palavras: n, status };
  }, [value]);

  const labelStatus = {
    neutro: '',
    baixo: ' · muito curta',
    ideal: ' · tamanho ideal ✓',
    alto: ' · atenção ao limite',
  };

  return (
    <div className="textarea-wrapper">
      <label className="input-label">Sua Redação</label>
      <textarea
        className={`textarea-redacao ${disabled ? 'disabled' : ''}`}
        placeholder="Cole ou escreva sua redação aqui. O sistema avaliará nas 5 competências do ENEM..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        spellCheck={true}
      />
      <div className={`char-counter status-${status}`}>
        {palavras} palavra{palavras !== 1 ? 's' : ''}
        <span className="status-hint">{labelStatus[status]}</span>
      </div>
    </div>
  );
}