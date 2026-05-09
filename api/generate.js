import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt, systemPrompt, temperature = 0.7 } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'OpenRouter API Key not configured' });
  }

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'google/gemini-3.1-flash-lite',
        messages: [
          { role: 'system', content: systemPrompt || 'You are an expert academic editor and document formatter.' },
          { role: 'user', content: prompt }
        ],
        temperature: temperature,
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://maquetador-academico.vercel.app', // Optional
          'X-Title': 'Maquetador Académico Inteligente',
          'Content-Type': 'application/json',
        },
      }
    );

    const result = response.data.choices[0].message.content;
    return res.status(200).json({ result });
  } catch (error) {
    console.error('OpenRouter Error:', error.response?.data || error.message);
    return res.status(500).json({ 
      error: 'Error generating content', 
      details: error.response?.data || error.message 
    });
  }
}
