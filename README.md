# PieSpy v2 — Deploy to Vercel

## What's different in v2
- **3-step pipeline**: resolve location → discover restaurants → enrich each one individually
- **Progressive loading**: results appear one by one as each restaurant is researched
- **Accepts anything**: city name, zip code, casual language, or GPS location
- **No invented data**: each step is a focused, isolated API call

## Files
```
api/
  resolve.js    — converts any input to city/state (handles zip codes, casual language, GPS)
  discover.js   — finds real independent pizza restaurants in that city (names + addresses only)
  enrich.js     — deep-dives one restaurant at a time (contacts, financials, scoring)
public/
  index.html    — full frontend
vercel.json     — function timeout config
package.json
```

## Deploy

### Step 1 — Get an Anthropic API key
Go to console.anthropic.com → API Keys → Create new key.
Cost: ~$0.30–0.80 per full city search (discovery + 8–10 enrichments).

### Step 2 — Push to GitHub
Create a new private GitHub repo, upload all these files maintaining the folder structure.

### Step 3 — Deploy on Vercel
1. vercel.com → New Project → import your GitHub repo
2. Settings → Environment Variables → add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your key from Step 1
3. Click Deploy

Your URL will be live in ~30 seconds.

## Notes
- Each enrichment call can take 15–30 seconds. Batches of 3 run in parallel.
- Total search time: ~45–90 seconds for a full city
- Vercel Hobby tier (free) supports 60s function timeout — already configured in vercel.json
- If you hit timeout errors on large cities, upgrade to Vercel Pro ($20/month) for 300s timeout
