export const maxDuration = 15;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set in Vercel environment variables.' });
  }

  const { input, lat, lng } = req.body;

  const userMessage = (lat && lng)
    ? `GPS coordinates: latitude ${lat}, longitude ${lng}. What city and state is this in? Return the JSON.`
    : `Location input from a sales rep: "${input}" — could be a city name, zip code, or casual phrase like "pizza spots near Naples" or "around Fort Myers". What city and state do they mean? If it's a zip code, search to confirm the city. Return the JSON.`;

  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        system: `You are a geography parser for a US sales tool. Convert any location input into a clean city + state.

Examples:
"cape coral"           → {"city":"Cape Coral","state":"FL","display":"Cape Coral, FL","valid":true}
"33904"                → {"city":"Cape Coral","state":"FL","display":"Cape Coral, FL","valid":true}
"pizza spots in naples"→ {"city":"Naples","state":"FL","display":"Naples, FL","valid":true}
"around fort myers"    → {"city":"Fort Myers","state":"FL","display":"Fort Myers, FL","valid":true}
"tampa bay area"       → {"city":"Tampa","state":"FL","display":"Tampa, FL","valid":true}
"chicago"              → {"city":"Chicago","state":"IL","display":"Chicago, IL","valid":true}
"10001"                → {"city":"New York","state":"NY","display":"New York, NY","valid":true}

Use web search for zip codes or coordinates you don't recognize.

Return ONLY this JSON — no other text, no markdown:
{"city":"City Name","state":"XX","display":"City Name, XX","valid":true}

If you cannot determine a valid US city:
{"valid":false,"error":"Could not understand that location"}`,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    const raw = await resp.text();
    if (!resp.ok) {
      let msg = `API error ${resp.status}`;
      try { const j = JSON.parse(raw); msg = j.error?.message || msg; } catch(e) {}
      return res.status(resp.status).json({ valid: false, error: msg });
    }

    const data = JSON.parse(raw);
    const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    const match = txt.match(/\{[\s\S]*?\}/);
    if (!match) return res.status(200).json({ valid: false, error: 'Could not parse location from: ' + (input || `${lat},${lng}`) });

    try {
      const result = JSON.parse(match[0]);
      return res.status(200).json(result);
    } catch(e) {
      return res.status(200).json({ valid: false, error: 'Parse error: ' + e.message });
    }

  } catch (err) {
    return res.status(500).json({ valid: false, error: 'Server error: ' + err.message });
  }
}
