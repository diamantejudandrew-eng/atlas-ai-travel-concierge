require('dotenv').config();
const express = require('express');
const path    = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Health check ─────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok', service: 'ATLAS' }));

// ── Generate itinerary (Groq) ─────────────────────────────
app.post('/api/generate', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: {
        message:
          'GROQ_API_KEY is not configured. ' +
          'Copy .env.example → .env and add your Groq key. ' +
          'Get a free key at https://console.groq.com'
      }
    });
  }

  const { system, messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: { message: 'Invalid request body.' } });
  }

  // Groq uses OpenAI-compatible format:
  // system prompt goes as the first message with role "system"
  const groqMessages = [
    { role: 'system', content: system || '' },
    ...messages
  ];

  try {
    const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model:      'llama-3.3-70b-versatile',  // Groq's best free model
        max_tokens: 2000,
        temperature: 0.7,
        messages:   groqMessages
      })
    });

    const groqData = await upstream.json();

    if (groqData.error) {
      return res.status(500).json({ error: groqData.error });
    }

    // Normalize response to match the shape the frontend expects:
    // { content: [{ text: "..." }] }
    const text = groqData.choices?.[0]?.message?.content || '';
    res.json({ content: [{ text }] });

  } catch (err) {
    console.error('[ATLAS] Groq error:', err.message);
    res.status(500).json({ error: { message: err.message } });
  }
});

// ── Start ─────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  const key = process.env.GROQ_API_KEY;
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║   ATLAS — AI Travel Concierge        ║');
  console.log('║   Built by Arko Automation           ║');
  console.log('╚══════════════════════════════════════╝');
  console.log(`\n  ✦  Live at:  http://localhost:${PORT}`);
  console.log(`  ✦  Groq key: ${key ? '✓ Loaded' : '✗ Missing — add GROQ_API_KEY to .env'}`);
  console.log(`  ✦  Model:    llama-3.3-70b-versatile`);
  console.log('\n  Press Ctrl+C to stop.\n');
});
