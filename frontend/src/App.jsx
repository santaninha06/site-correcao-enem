import { useState, useEffect } from 'react';
import TextAreaRedacao from './components/TextAreaRedacao';
import BotaoCorrigir from './components/BotaoCorrigir';
import ResultadoCorrecao from './components/ResultadoCorrecao';
import LoadingCorretor from './components/LoadingCorretor';
import MensagemErro from './components/MensagemErro';
import Navbar from './components/Navbar';
import ModalLogin from './components/ModalLogin';
import PaginaPlanos from './components/PaginaPlanos';
import Sidebar from './components/Sidebar';
import useCorretor from './hooks/useCorretor';
import './App.css';

function lerStorage(chave, fallback) {
  try {
    const val = localStorage.getItem(chave);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [redacao, setRedacao] = useState(() => lerStorage('rascunho_redacao', ''));
  const [usuario, setUsuario] = useState(() => lerStorage('usuario_logado', null));
  const [historico, setHistorico] = useState(() => lerStorage('historico_correcoes', []));
  const [itemAtivo, setItemAtivo] = useState(null); // id do item selecionado na sidebar
  const [pagina, setPagina] = useState('home');
  const [modalLogin, setModalLogin] = useState(false);
  const { resultado, loading, erro, corrigir, limpar, setResultado } = useCorretor();

  // Persiste rascunho
  useEffect(() => {
    try { localStorage.setItem('rascunho_redacao', JSON.stringify(redacao)); } catch {}
  }, [redacao]);

  // Persiste usuário
  useEffect(() => {
    try {
      if (usuario) localStorage.setItem('usuario_logado', JSON.stringify(usuario));
      else localStorage.removeItem('usuario_logado');
    } catch {}
  }, [usuario]);

  // Persiste histórico sempre que muda
  useEffect(() => {
    try { localStorage.setItem('historico_correcoes', JSON.stringify(historico)); } catch {}
  }, [historico]);

  // Quando chega um resultado novo, salva no histórico
  useEffect(() => {
    if (!resultado) return;
    const novoItem = {
      id: Date.now().toString(),
      redacao,
      resultado,
      data: new Date().toISOString(),
    };
    setHistorico(prev => [novoItem, ...prev].slice(0, 30)); // máximo 30 itens
    setItemAtivo(novoItem.id);
  }, [resultado]);

  const handleCorrigir = () => {
    if (!usuario) { setModalLogin(true); return; }
    setItemAtivo(null);
    corrigir(redacao);
  };

  // Clicou em um item do histórico — exibe aquela correção
  const handleSelecionarHistorico = (item) => {
    setRedacao(item.redacao);
    setResultado(item.resultado);
    setItemAtivo(item.id);
    setPagina('home');
  };

  // Nova redação em branco
  const handleNova = () => {
    limpar();
    setRedacao('');
    setItemAtivo(null);
    try { localStorage.removeItem('rascunho_redacao'); } catch {}
  };

  // Limpar todo o histórico
  const handleLimparHistorico = () => {
    setHistorico([]);
    limpar();
    setRedacao('');
    setItemAtivo(null);
    try {
      localStorage.removeItem('historico_correcoes');
      localStorage.removeItem('rascunho_redacao');
    } catch {}
  };

  const handleLogin = (dados) => { setUsuario(dados); setModalLogin(false); };
  const handleLogout = () => { setUsuario(null); limpar(); };

  return (
    <div className="app-root">
      <Navbar
        usuario={usuario}
        onLoginClick={() => setModalLogin(true)}
        onLogout={handleLogout}
        onPlanosClick={() => setPagina('planos')}
        onHomeClick={() => { setPagina('home'); limpar(); }}
        paginaAtual={pagina}
      />

      {pagina === 'planos' && (
        <PaginaPlanos usuario={usuario} onLoginClick={() => setModalLogin(true)} onVoltar={() => setPagina('home')} />
      )}

      {pagina === 'home' && (
        <div className="home-layout">

          {/* Sidebar esquerda */}
          <Sidebar
            historico={historico}
            itemAtivo={itemAtivo}
            onSelecionar={handleSelecionarHistorico}
            onNova={handleNova}
            onLimpar={handleLimparHistorico}
          />

          {/* Conteúdo principal */}
          <main className="main-content">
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
                  <TextAreaRedacao value={redacao} onChange={setRedacao} disabled={loading} />
                  <BotaoCorrigir
                    onClick={handleCorrigir}
                    disabled={loading || redacao.trim().split(/\s+/).filter(Boolean).length < 50}
                    logado={!!usuario}
                  />
                  {!usuario && (
                    <p className="login-hint">
                      <span onClick={() => setModalLogin(true)}>Faça login</span> para corrigir sua redação
                    </p>
                  )}
                </section>
              )}

              {loading && <LoadingCorretor />}
              {erro && !loading && <MensagemErro mensagem={erro} onTentar={() => corrigir(redacao)} />}
              {resultado && !loading && <ResultadoCorrecao resultado={resultado} onNova={handleNova} />}
            </div>
          </main>

        </div>
      )}

      {modalLogin && (
        <ModalLogin
          onClose={() => setModalLogin(false)}
          onLogin={handleLogin}
          onPlanos={() => { setModalLogin(false); setPagina('planos'); }}
        />
      )}
    </div>
  );
}