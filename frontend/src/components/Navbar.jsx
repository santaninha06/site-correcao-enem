import { useState } from 'react';

export default function Navbar({ usuario, onLoginClick, onLogout, onPlanosClick, onHomeClick, paginaAtual }) {
    const [menuAberto, setMenuAberto] = useState(false);

    const planoLabel = {
        gratuito: 'Gratuito',
        basico: 'Básico',
        premium: 'Premium',
        ilimitado: 'Ilimitado',
    };

    const planoCor = {
        gratuito: 'plano-gray',
        basico: 'plano-blue',
        premium: 'plano-gold',
        ilimitado: 'plano-purple',
    };

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                {/* Logo */}
                <button className="nav-logo" onClick={onHomeClick}>
                    <span className="nav-logo-icon">✦</span>
                    Corretor ENEM
                </button>

                {/* Links centrais */}
                <div className="nav-links">
                    <button
                        className={`nav-link ${paginaAtual === 'home' ? 'active' : ''}`}
                        onClick={onHomeClick}
                    >
                        Corrigir
                    </button>
                    <button
                        className={`nav-link ${paginaAtual === 'planos' ? 'active' : ''}`}
                        onClick={onPlanosClick}
                    >
                        Planos
                    </button>
                </div>

                {/* Área do usuário */}
                <div className="nav-user">
                    {!usuario ? (
                        <>
                            <button className="btn-nav-planos" onClick={onPlanosClick}>Ver planos</button>
                            <button className="btn-nav-login" onClick={onLoginClick}>Entrar</button>
                        </>
                    ) : (
                        <div className="user-menu-wrap">
                            <button
                                className="user-avatar-btn"
                                onClick={() => setMenuAberto(!menuAberto)}
                            >
                                <div className="user-avatar">
                                    {usuario.nome.charAt(0).toUpperCase()}
                                </div>
                                <div className="user-info">
                                    <span className="user-nome">{usuario.nome.split(' ')[0]}</span>
                                    <span className={`user-plano-badge ${planoCor[usuario.plano] || 'plano-gray'}`}>
                                        {planoLabel[usuario.plano] || 'Gratuito'}
                                    </span>
                                </div>
                                <span className="chevron">{menuAberto ? '▲' : '▼'}</span>
                            </button>

                            {menuAberto && (
                                <div className="user-dropdown">
                                    <div className="dropdown-header">
                                        <p className="dropdown-nome">{usuario.nome}</p>
                                        <p className="dropdown-email">{usuario.email}</p>
                                    </div>
                                    <div className="dropdown-divider" />
                                    <button className="dropdown-item" onClick={() => { onPlanosClick(); setMenuAberto(false); }}>
                                        Mudar plano
                                    </button>
                                    <button className="dropdown-item danger" onClick={() => { onLogout(); setMenuAberto(false); }}>
                                        Sair
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}