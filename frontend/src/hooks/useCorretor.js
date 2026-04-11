import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function useCorretor() {
  const [resultado, setResultado] = useState(null);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState(null);

  const corrigir = async (redacao) => {
    const palavras = redacao.trim().split(/\s+/).filter(Boolean).length;
    if (palavras < 50) {
      setErro('A redação precisa ter pelo menos 50 palavras.');
      return;
    }

    setLoading(true);
    setErro(null);
    setResultado(null);

    try {
      const response = await fetch(`${API_URL}/corrigir`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ redacao: redacao.trim() }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.erro || `Erro ${response.status}`);
      setResultado(data);
    } catch (err) {
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        setErro('Não foi possível conectar ao servidor. Verifique se o backend está rodando em ' + API_URL);
      } else {
        setErro(err.message || 'Ocorreu um erro inesperado. Tente novamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  const limpar = () => { setResultado(null); setErro(null); };

  // Exposto para permitir carregar resultado salvo do histórico
  return { resultado, loading, erro, corrigir, limpar, setResultado };
}