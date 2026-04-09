import { useState } from 'react';
import TextAreaRedacao from './components/TextAreaRedacao';
import BotaoCorrigir from './components/BotaoCorrigir';
import ResultadoCorrecao from './components/ResultadoCorrecao';
import LoadingCorretor from './components/LoadingCorretor';
import MensagemErro from './components/MensagemErro';
import useCorretor from './hooks/useCorretor';
import './App.css';

export default function App() {
  const [redacao, setRedacao] = useState('');
  const { resultado, loading, erro, corrigir, limpar } = useCorretor();

  const handleCorrigir = () => corrigir(redacao);

  const handleNova = () => {
    limpar();
    setRedacao('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-badge">IA · ENEM</div>
        <h1 className="app-title">
          Corretor de Redação<br />
          <span>com Inteligência Artificial</span>
        </h1>
        <p className="app-subtitle">
          Avaliação completa nas 5 competências do ENEM · Nota de 0 a 1000
        </p>
      </header>

      {!resultado && (
        <section className="input-section">
          <TextAreaRedacao
            value={redacao}
            onChange={setRedacao}
            disabled={loading}
          />
          <BotaoCorrigir
            onClick={handleCorrigir}
            disabled={loading || redacao.trim().split(/\s+/).filter(Boolean).length < 50}
          />
        </section>
      )}

      {loading && <LoadingCorretor />}

      {erro && !loading && (
        <MensagemErro mensagem={erro} onTentar={() => corrigir(redacao)} />
      )}

      {resultado && !loading && (
        <ResultadoCorrecao resultado={resultado} onNova={handleNova} />
      )}
    </div>
  );
}