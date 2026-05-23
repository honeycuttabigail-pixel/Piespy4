export const maxDuration = 45;

const CHAINS = [
  "domino's","pizza hut","little caesars","papa john's","papa murphy's",
  "marco's pizza","jet's pizza","hungry howie's","mellow mushroom","blaze pizza",
  "mod pizza","sbarro","chuck e cheese","cicis","round table","godfather's",
  "pizza inn","california pizza kitchen","pieology","your pie"
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set.' });
  }

  const { city, state } = req.body;
  if (!city || !state) return res.status(400).json({ error: 'city and state are required' });

  const location = city + ', ' + state;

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
        max_tokens: 1500,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        system: `You are a restaurant discovery agent. Find real independent pizza restaurants in a given city. Do NOT look up owners, contacts, or scores — just find names and addresses.

Run these searches:
1. "pizza restaurant [CITY STATE]"
2. "pizzeria [CITY STATE]"
3. "best pizza [CITY STATE] Yelp"
4. "Italian restaurant pizza [CITY STATE]"
5. "pizza delivery [CITY STATE]"

EXCLUDE all national chains — Domino's, Pizza Hut, Little Caesars, Papa John's, Papa Murphy's, Marco's Pizza, Jet's Pizza, Hungry Howie's, Mellow Mushroom, Blaze Pizza, MOD Pizza, Sbarro, Chuck E Cheese, Cicis, Round Table, Godfather's, Pizza Inn, California Pizza Kitchen.

Only include restaurants you can confirm actually exist at a real address.

Return ONLY a raw JSON array. First character must be [ and last must be ]. No text before or after.

Format: [{"name":"Restaurant Name","address":"123 Main St","city_state":"City, ST"}]

Maximum 12 restaurants.`,
        messages: [{
          role: 'user',
          content: `Find independent pizza restaurants in ${location}. Run all 5 searches. Return only the JSON array.`
        }]
      })
    });

    const raw = await resp.text();
    if (!resp.ok) {
      let msg = `API error ${resp.status}`;
      try { const j = JSON.parse(raw); msg = j.error?.message || msg; } catch(e) {}
      return res.status(resp.status).json({ error: msg });
    }

    const data = JSON.parse(raw);
    const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();

    // Extract JSON array — must start with [{ to avoid preamble text
    const match = txt.match(/\[\s*\{[\s\S]*\}\s*\]/);
    if (!match) {
      return res.status(200).json({ restaurants: [], raw_preview: txt.slice(0, 300) });
    }

    let restaurants;
    try {
      restaurants = JSON.parse(match[0]);
    } catch(e) {
      return res.status(200).json({ restaurants: [], error: 'Parse error: ' + e.message });
    }

    // Ensure city_state is set and filter chains
    const filtered = restaurants
      .map(r => ({
        name: r.name || '',
        address: r.address || '',
        city_state: r.city_state || location
      }))
      .filter(r => {
        if (!r.name) return false;
        const n = r.name.toLowerCase();
        return !CHAINS.some(chain => n.includes(chain));
      });

    return res.status(200).json({ restaurants: filtered });

  } catch (err) {
    return res.status(500).json({ error: 'Server error: ' + err.message });
  }
}
