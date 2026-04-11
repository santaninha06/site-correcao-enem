import { useState } from 'react';

export default function ModalLogin({ onClose, onLogin, onPlanos }) {
  const [aba, setAba] = useState('login'); // 'login' | 'cadastro'
  const [form, setForm] = useState({ nome: '', email: '', senha: '' });
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (campo, val) => setForm(f => ({ ...f, [campo]: val }));

  const handleSubmit = async () => {
    setErro('');
    if (!form.email || !form.senha) { setErro('Preencha e-mail e senha.'); return; }
    if (aba === 'cadastro' && !form.nome) { setErro('Preencha seu nome.'); return; }
    if (form.senha.length < 6) { setErro('Senha precisa ter pelo menos 6 caracteres.'); return; }

    setLoading(true);
    // Simulação de autenticação (substitua por chamada real à sua API)
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);

    onLogin({
      nome: aba === 'cadastro' ? form.nome : form.email.split('@')[0],
      email: form.email,
      plano: 'gratuito',
    });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-logo">✦</div>
        <h2 className="modal-title">
          {aba === 'login' ? 'Bem-vindo!' : 'Criar conta gratuita'}
        </h2>
        <p className="modal-sub">
          {aba === 'login'
            ? 'Entre para corrigir suas redações com IA'
            : 'Comece grátis, sem cartão de crédito'}
        </p>

        {/* Abas */}
        <div className="modal-tabs">
          <button
            className={`modal-tab ${aba === 'login' ? 'active' : ''}`}
            onClick={() => { setAba('login'); setErro(''); }}
          >
            Entrar
          </button>
          <button
            className={`modal-tab ${aba === 'cadastro' ? 'active' : ''}`}
            onClick={() => { setAba('cadastro'); setErro(''); }}
          >
            Cadastrar
          </button>
        </div>

        {/* Formulário */}
        <div className="modal-form">
          {aba === 'cadastro' && (
            <div className="form-group">
              <label className="form-label">Nome completo</label>
              <input
                className="form-input"
                type="text"
                placeholder="Seu nome"
                value={form.nome}
                onChange={e => set('nome', e.target.value)}
              />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">E-mail</label>
            <input
              className="form-input"
              type="email"
              placeholder="seu@email.com"
              value={form.email}
              onChange={e => set('email', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Senha</label>
            <input
              className="form-input"
              type="password"
              placeholder="••••••••"
              value={form.senha}
              onChange={e => set('senha', e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
            />
          </div>

          {erro && <p className="form-erro">{erro}</p>}

          <button
            className="btn-modal-submit"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Aguarde...' : aba === 'login' ? 'Entrar' : 'Criar conta'}
          </button>
        </div>

        <div className="modal-divider"><span>ou</span></div>

        <p className="modal-planos-cta">
          Quer mais correções?{' '}
          <button onClick={onPlanos}>Ver planos premium</button>
        </p>
      </div>
    </div>
  );
}