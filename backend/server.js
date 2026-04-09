const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
}));
app.use(express.json({ limit: '10kb' }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function buildPrompt(redacao) {
  return `Você é um corretor especialista em redações do ENEM com mais de 15 anos de experiência. Avalie a redação abaixo com máxima precisão, seguindo os critérios oficiais do INEP.

REDAÇÃO DO CANDIDATO:
---
${redacao}
---

Avalie nas 5 competências oficiais do ENEM (0, 40, 80, 120, 160 ou 200 cada):

COMPETÊNCIA 1 — Domínio da Norma Padrão: ortografia, acentuação, concordância, regência, pontuação.
COMPETÊNCIA 2 — Compreensão do Tema: se aborda o tema proposto, fuga = 0.
COMPETÊNCIA 3 — Argumentação: qualidade dos argumentos, repertório sociocultural, tese.
COMPETÊNCIA 4 — Coesão: conectivos, progressão textual, referenciação, coerência.
COMPETÊNCIA 5 — Proposta de Intervenção: agente + ação + finalidade + detalhamento; respeito aos Direitos Humanos.

RESPONDA EXCLUSIVAMENTE com JSON válido, sem markdown, sem texto antes ou depois:

{
  "nota_geral": ,
  "competencias": {
    "norma": <0-200>,
    "tema": <0-200>,
    "argumentacao": <0-200>,
    "coesao": <0-200>,
    "intervencao": <0-200>
  },
  "pontos_fortes": ["", ""],
  "pontos_fracos": ["", ""],
  "sugestoes": ["", "", ""],
  "comentario_geral": ""
}`;
}

app.post('/corrigir', async (req, res) => {
  const { redacao } = req.body;

  if (!redacao || typeof redacao !== 'string') {
    return res.status(400).json({ erro: 'Redação não fornecida.' });
  }

  const palavras = redacao.trim().split(/\s+/).filter(Boolean).length;

  if (palavras < 50) {
    return res.status(400).json({ erro: 'Redação muito curta. Mínimo de 50 palavras.' });
  }
  if (palavras > 700) {
    return res.status(400).json({ erro: 'Redação muito longa. Máximo de 700 palavras.' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Você é um corretor especialista em redações do ENEM.' },
        { role: 'user', content: buildPrompt(redacao) }
      ],
      temperature: 0.7,
    });

    const rawText = response.choices[0].message.content;

    let resultado;
    try {
      const jsonStr = rawText.replace(/```json|```/g, '').trim();
      resultado = JSON.parse(jsonStr);
    } catch {
      console.error('Erro ao parsear JSON da IA:', rawText);
      return res.status(500).json({ erro: 'Erro ao processar resposta da IA. Tente novamente.' });
    }

    // garante soma correta
    resultado.nota_geral = Object.values(resultado.competencias).reduce((a, b) => a + b, 0);

    return res.json(resultado);

  } catch (error) {
    console.error('Erro OpenAI:', error.message);

    if (error.status === 401) {
      return res.status(401).json({ erro: 'Chave de API inválida. Verifique OPENAI_API_KEY no .env' });
    }

    return res.status(500).json({ erro: 'Erro interno. Tente novamente.' });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});