import { useState, useEffect } from 'react';

const STEPS = [
  'Analisando a norma padrão da língua...',
  'Verificando a compreensão do tema...',
  'Avaliando os argumentos e repertório...',
  'Checando coesão e coerência textual...',
  'Analisando a proposta de intervenção...',
  'Calculando a nota final...',
];

export default function LoadingCorretor() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p className="loading-title">A IA está corrigindo sua redação...</p>
      <p className="loading-step">{STEPS[step]}</p>
      <div className="loading-dots">
        {STEPS.map((_, i) => (
          <div key={i} className={`dot ${i === step ? 'active' : ''}`} />
        ))}
      </div>
    </div>
  );
}