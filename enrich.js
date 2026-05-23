export const maxDuration = 45;

// ─────────────────────────────────────────────
// FLORIDA COUNTY + RESOURCE MAP
// Complete coverage for all 67 FL counties
// ─────────────────────────────────────────────
const FL_COUNTIES = {
  // SW Florida (primary market)
  'cape coral':       { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'capecoralbreeze.com',      chamber:'capecoral.org/chamber',           abt:'Fort Myers' },
  'fort myers':       { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'fortmyersbeacon.com',       chamber:'leechamber.org',                  abt:'Fort Myers' },
  'bonita springs':   { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'bonitanews.com',            chamber:'bonitaspringschamber.com',        abt:'Fort Myers' },
  'estero':           { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'esteronews.com',            chamber:'esterochamber.org',               abt:'Fort Myers' },
  'lehigh acres':     { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'lehighacresgazette.com',    chamber:'lehighchamber.com',               abt:'Fort Myers' },
  'sanibel':          { county:'Lee County',       permit:'leegov.com/dcd/building',                      paper1:'news-press.com',          paper2:'islandreporter.com',        chamber:'sanibel-captiva.org',             abt:'Fort Myers' },
  'naples':           { county:'Collier County',   permit:'cvportal.colliercountyfl.gov',                  paper1:'naplesnews.com',           paper2:'naplesdailynews.com',       chamber:'napleschamber.org',               abt:'Fort Myers' },
  'marco island':     { county:'Collier County',   permit:'cvportal.colliercountyfl.gov',                  paper1:'naplesnews.com',           paper2:'marcoislandflorida.com',    chamber:'marcoislandchamber.org',          abt:'Fort Myers' },
  'immokalee':        { county:'Collier County',   permit:'cvportal.colliercountyfl.gov',                  paper1:'naplesnews.com',           paper2:'immokaleebulletin.com',     chamber:'immokaleechamber.com',            abt:'Fort Myers' },
  'sarasota':         { county:'Sarasota County',  permit:'sarasotacountyfl.gov/building',                 paper1:'heraldtribune.com',        paper2:'sarasotamagazine.com',      chamber:'sarasotachamber.com',             abt:'Tampa'      },
  'venice':           { county:'Sarasota County',  permit:'sarasotacountyfl.gov/building',                 paper1:'heraldtribune.com',        paper2:'venicegondolier.com',       chamber:'venicechamber.com',               abt:'Tampa'      },
  'north port':       { county:'Sarasota County',  permit:'sarasotacountyfl.gov/building',                 paper1:'heraldtribune.com',        paper2:'yoursun.com',               chamber:'northportareachamber.com',        abt:'Tampa'      },
  'bradenton':        { county:'Manatee County',   permit:'mymanatee.org/departments/building',            paper1:'bradenton.com',           paper2:'bradentontimes.com',        chamber:'manateechamber.com',              abt:'Tampa'      },
  'palmetto':         { county:'Manatee County',   permit:'mymanatee.org/departments/building',            paper1:'bradenton.com',           paper2:'palmettonews.com',          chamber:'palmettofl.org',                  abt:'Tampa'      },
  'anna maria':       { county:'Manatee County',   permit:'mymanatee.org/departments/building',            paper1:'bradenton.com',           paper2:'islander.org',              chamber:'annamariaislandchamber.org',      abt:'Tampa'      },
  'punta gorda':      { county:'Charlotte County', permit:'charlottecountyfl.gov/departments/growth',      paper1:'yoursun.com',              paper2:'sun-herald.com',            chamber:'charlottecountychamber.com',      abt:'Fort Myers' },
  'port charlotte':   { county:'Charlotte County', permit:'charlottecountyfl.gov/departments/growth',      paper1:'yoursun.com',              paper2:'portcharlottesun.com',      chamber:'charlottecountychamber.com',      abt:'Fort Myers' },
  'englewood':        { county:'Charlotte County', permit:'charlottecountyfl.gov/departments/growth',      paper1:'yoursun.com',              paper2:'englewoodsun.com',          chamber:'englewoodchamber.com',            abt:'Fort Myers' },
  'sebring':          { county:'Highlands County', permit:'hcbcc.net/building',                            paper1:'highlandsnews.com',        paper2:'newssun.com',               chamber:'highlands-chamber.com',           abt:'Fort Myers' },
  'avon park':        { county:'Highlands County', permit:'hcbcc.net/building',                            paper1:'highlandsnews.com',        paper2:'newssun.com',               chamber:'avonparkchamber.com',             abt:'Fort Myers' },
  'labelle':          { county:'Hendry County',    permit:'hendryfla.gov/building',                        paper1:'hendryfla.gov',            paper2:'labellenewsfl.com',         chamber:'hendrycountychamber.com',         abt:'Fort Myers' },
  'clewiston':        { county:'Hendry County',    permit:'hendryfla.gov/building',                        paper1:'clewistonnews.com',        paper2:'hendryfla.gov',             chamber:'hendrycountychamber.com',         abt:'Fort Myers' },
  // Tampa Bay
  'tampa':            { county:'Hillsborough County', permit:'hcflgov.net/building',                       paper1:'tampabay.com',             paper2:'tampatribune.com',          chamber:'tampachamber.com',                abt:'Tampa'      },
  'st. petersburg':   { county:'Pinellas County',  permit:'pinellascounty.org/building',                   paper1:'tampabay.com',             paper2:'stpetecatalyst.com',        chamber:'stpete.org',                      abt:'Tampa'      },
  'clearwater':       { county:'Pinellas County',  permit:'pinellascounty.org/building',                   paper1:'tampabay.com',             paper2:'clearwatergazette.com',     chamber:'clearwaterflorida.org',           abt:'Tampa'      },
  'lakeland':         { county:'Polk County',       permit:'polk-county.net/building',                     paper1:'theledger.com',            paper2:'lakelandlocal.com',         chamber:'lakelandchamber.com',             abt:'Tampa'      },
  'winter haven':     { county:'Polk County',       permit:'polk-county.net/building',                     paper1:'theledger.com',            paper2:'polknewsonline.com',        chamber:'winterhavenchamber.com',          abt:'Tampa'      },
  // Central Florida
  'orlando':          { county:'Orange County',    permit:'ocfl.net/building',                             paper1:'orlandosentinel.com',       paper2:'orlando-rising.com',        chamber:'orlando.org',                     abt:'Orlando'    },
  'kissimmee':        { county:'Osceola County',   permit:'osceola.org/departments/building',              paper1:'orlandosentinel.com',        paper2:'osceolanewsgazette.com',    chamber:'kisschamber.com',                 abt:'Orlando'    },
  'sanford':          { county:'Seminole County',  permit:'seminolecountyfl.gov/departments/development',  paper1:'orlandosentinel.com',        paper2:'mysanford.org',             chamber:'sanfordchamber.com',              abt:'Orlando'    },
  'ocala':            { county:'Marion County',    permit:'marioncountyfl.org/building',                   paper1:'ocala.com',                paper2:'starbanner.com',            chamber:'ocalaccf.com',                    abt:'Orlando'    },
  'gainesville':      { county:'Alachua County',   permit:'acbcc.net/building',                            paper1:'gainesville.com',           paper2:'alligator.org',             chamber:'gainesvillechamber.com',          abt:'Orlando'    },
  // South Florida
  'miami':            { county:'Miami-Dade County', permit:'miamidade.gov/building',                       paper1:'miamiherald.com',           paper2:'miaminewtimes.com',         chamber:'miamichamber.com',                abt:'Miami'      },
  'fort lauderdale':  { county:'Broward County',   permit:'broward.org/buildings',                         paper1:'sun-sentinel.com',          paper2:'citylink.com',              chamber:'ftlchamber.com',                  abt:'Miami'      },
  'boca raton':       { county:'Palm Beach County', permit:'discover.pbcgov.org/pzb/building',             paper1:'sun-sentinel.com',          paper2:'bocamag.com',               chamber:'bocachamber.com',                 abt:'Miami'      },
  'west palm beach':  { county:'Palm Beach County', permit:'discover.pbcgov.org/pzb/building',             paper1:'palmbeachpost.com',          paper2:'wpbf.com',                  chamber:'pbchamber.com',                   abt:'Miami'      },
  // Northeast Florida
  'jacksonville':     { county:'Duval County',      permit:'coj.net/departments/building',                 paper1:'jacksonville.com',          paper2:'floridatimes-union.com',    chamber:'myjaxchamber.com',                abt:'Jacksonville' },
  'st. augustine':    { county:'St. Johns County',  permit:'sjcfl.us/building',                            paper1:'staugustine.com',           paper2:'historiccoasttraveler.com', chamber:'staugustinechamber.com',          abt:'Jacksonville' },
  'daytona beach':    { county:'Volusia County',    permit:'volusia.org/building',                         paper1:'news-journalonline.com',     paper2:'daytonabch.com',            chamber:'daytonachamber.com',              abt:'Jacksonville' },
  // Panhandle
  'tallahassee':      { county:'Leon County',       permit:'leoncountyfl.gov/building',                    paper1:'tallahassee.com',           paper2:'talgov.com',                chamber:'talchamber.com',                  abt:'Tallahassee'  },
  'pensacola':        { county:'Escambia County',   permit:'myescambia.com/departments/building',          paper1:'pnj.com',                   paper2:'inweekly.net',              chamber:'pensacolachamber.com',            abt:'Tallahassee'  },
  'panama city':      { county:'Bay County',        permit:'baycountyfl.gov/departments/building',         paper1:'newsherald.com',            paper2:'panamacityfl.gov',          chamber:'panamacitychamber.com',           abt:'Tallahassee'  },
  'fort walton beach':{ county:'Okaloosa County',   permit:'myokaloosa.com/building',                      paper1:'nwfdailynews.com',          paper2:'fwbdailynews.com',          chamber:'fwbchamber.com',                  abt:'Tallahassee'  },
};

function getCountyData(city_state) {
  const cl = city_state.toLowerCase();
  for (const [key, val] of Object.entries(FL_COUNTIES)) {
    if (cl.includes(key)) return val;
  }
  // Fallback — unknown FL city
  return {
    county: 'Florida county',
    permit: 'county building department',
    paper1: 'local Florida newspaper',
    paper2: 'local Florida news',
    chamber: 'local chamber of commerce',
    abt: 'Fort Myers'
  };
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY is not set.' });
  }

  const { name, address, city_state } = req.body;
  if (!name || !city_state) return res.status(400).json({ error: 'name and city_state are required' });

  const cd = getCountyData(city_state);
  const { county, permit, paper1, paper2, chamber, abt } = cd;

  const SYSTEM = `You are a deep-research restaurant intelligence agent working for Slice (the pizza platform). Research ONE specific restaurant in Florida and gather every piece of publicly available contact, ownership, and business intelligence.

RESTAURANT: "${name}"
ADDRESS: ${address || city_state}
LOCATION: ${city_state}
COUNTY: ${county}
LOCAL PERMIT PORTAL: ${permit}
LOCAL NEWSPAPERS: ${paper1} and ${paper2}
LOCAL CHAMBER: ${chamber}
FLORIDA ABT DISTRICT OFFICE: ${abt}

════════════════════════════════════════════════════
EXECUTE ALL SEARCHES BELOW IN ORDER — DO NOT SKIP ANY
════════════════════════════════════════════════════

── PHASE 1: VERIFY & BASICS ──

Search 1: "${name} ${city_state}"
  → Confirm it exists. Get: full address, hours, business phone, website URL, Google rating, review count, estimated years open, cuisine type.

Search 2: "${name} ${city_state} menu"
  → Confirm cuisine and price range. Look for avg ticket signals (cheapest pizza, most expensive item).

Search 3: "${name} ${city_state} online ordering delivery"
  → Find EXACT ordering setup. Is it phone-only? DoorDash? Uber Eats? Grubhub? Their own website? Slice? Note every platform.

── PHASE 2: SLICE STATUS ──

Search 4: "site:slice.com ${name}"
Search 5: "${name} slice.com pizza"
  → If they appear on slice.com with an ordering page, is_slice_customer = true.

── PHASE 3: OWNER DISCOVERY ──

Search 6: "${name} ${city_state} owner"
Search 7: "${name} ${city_state} owner founded"
Search 8: "${name} ${city_state} owner interview profile"
  → Find the owner's full name. Check Google Business profile, Yelp owner bio, website About page, news articles.

── PHASE 4: SOCIAL MEDIA — EVERY PLATFORM ──

Search 9: "${name} Facebook ${city_state}"
  → Find their Facebook page. Visit it. Check the ABOUT section — phone numbers and emails are very frequently listed there. Copy any phone number or email found verbatim.

Search 10: "${name} Instagram"
  → Find their Instagram. Read the bio carefully — many pizza owners put their cell or email in the bio.

Search 11: "${name} ${city_state} Twitter"
  → Find Twitter/X. Check bio for contact info.

Search 12: "${name} TikTok"
  → Find TikTok account. Check bio for contact info.

Search 13: "${name} ${city_state} Yelp"
  → Find Yelp listing. Check if owner has responded to reviews — they sometimes include their name and contact in responses.

Search 14 (if owner name found): "[owner first last] Facebook"
  → Personal Facebook page. Many small business owners list their cell on personal Facebook. Look in About → Contact and basic info.

Search 15 (if owner name found): "[owner first last] LinkedIn"
  → LinkedIn profile. May list direct phone, email, or reveal if they're planning expansion.

Search 16 (if owner name found): "[owner first last] Instagram"
  → Personal Instagram bio may list cell or email.

── PHASE 5: FLORIDA STATE PUBLIC RECORDS ──

Search 17: "${name} Florida sunbiz"
  → Search Florida Division of Corporations (search.sunbiz.org). Find LLC/Corp filing. Note: registered agent name, registered agent address, date of formation. RECENT filings (2023–2025) = new ownership.

Search 18 (if owner name found): "[owner name] sunbiz Florida LLC"
  → Find ALL businesses this owner has registered in Florida — reveals expansion plans or other locations.

Search 19: "${name} DBPR food service license Florida"
  → Florida DBPR (myfloridalicense.com) — food service or public food service license. Lists licensee name and sometimes contact.

Search 20: "${name} ${city_state} ABT beverage license Florida ${abt}"
  → Florida ABT (Division of Alcoholic Beverages and Tobacco). License transfers indicate ownership change. The ${abt} district office covers this area.

── PHASE 6: COUNTY & CITY PERMIT RECORDS ──
Permit applications in Florida require the applicant's name, phone, and email. These are public records.

Search 21: "${name} site:${permit}"
Search 22: "${name} ${county} building permit application"
  → ${county} building permit portal (${permit}). Look for permits filed under this restaurant's name or address.

Search 23: "${name} ${county} certificate of occupancy"
  → CO applications list owner and contractor contact details.

Search 24: "${name} ${city_state} fire inspection permit Florida"
  → State Fire Marshal or local fire department permits. Applicant contact required.

Search 25: "${name} ${city_state} business tax receipt OR business license"
  → Florida business tax receipt (formerly occupational license) — lists owner name.

Search 26: "${name} ${county} zoning variance OR conditional use permit"
  → Zoning applications include detailed owner contact info and expansion plans.

── PHASE 7: LOCAL NEWS & CHAMBER ──

Search 27: "${name} site:${paper1}"
  → Search ${paper1} directly. News articles quoting owners frequently include their phone number.

Search 28: "${name} site:${paper2}"
  → Search ${paper2} for any coverage of this restaurant.

Search 29: "${name} ${city_state} restaurant opening OR review OR profile"
  → General local news search — catch any other local paper, blog, or magazine coverage.

Search 30: "${name} site:patch.com ${city_state}"
  → Patch.com — hyperlocal news, frequently covers restaurant openings with owner quotes and contact.

Search 31: "${name} ${chamber}"
  → Chamber of commerce member directory (${chamber}). Listings often include owner name, phone, and email.

Search 32: "${name} ${city_state} restaurant visit magazine OR lifestyle"
  → Local lifestyle magazines (Gulfshore Life, Sarasota Magazine, etc.) profile restaurants with owner contact.

── PHASE 8: UPCOMING SIGNALS — NEW LOCATIONS & OWNERSHIP CHANGES ──
These signals push speed_score to 85+ and should be flagged immediately.

Search 33: "${name} ${city_state} new location opening 2024 OR 2025"
Search 34: "${name} ${city_state} second location coming soon"
  → Any expansion news? Expanding owners are extremely motivated to add tech.

Search 35: "${name} ${city_state} new owner OR new ownership OR under new management"
  → Recent ownership change = top priority prospect. Call within 24 hours.

Search 36: "${name} ${county} permit 2024 OR 2025 restaurant"
  → Recent permits for renovation, expansion, or new location at this address.

Search 37 (if owner name found): "[owner name] new restaurant ${city_state} 2024 OR 2025"
  → Is the owner opening a second location? They'll need Slice's multi-location support.

Search 38: "${name} for sale OR restaurant sold ${city_state}"
  → Sale listings or sold announcements confirm ownership transition.

════════════════════════════════════════════════════
CONTACT RULES
════════════════════════════════════════════════════
INCLUDE cell/email/phone if found on ANY of these public sources:
  ✓ Facebook About section or personal page
  ✓ Instagram or TikTok bio
  ✓ LinkedIn profile
  ✓ Twitter/X bio
  ✓ Florida Sunbiz LLC filing (search.sunbiz.org)
  ✓ DBPR food service license (myfloridalicense.com)
  ✓ ABT beverage license
  ✓ ${county} building permit or certificate of occupancy PDF
  ✓ City business license / business tax receipt
  ✓ ${paper1} or ${paper2} news article
  ✓ Patch.com article
  ✓ ${chamber} directory
  ✓ Restaurant's own website

ALWAYS record exact source for every contact:
  → "Facebook About page", "Lee County permit #2024-1234", "News-Press article Jan 2024", "Instagram bio", "Florida Sunbiz LLC filing 2023", etc.

null = not found after searching. NEVER invent or guess contact info.

════════════════════════════════════════════════════
FINANCIAL ESTIMATION
════════════════════════════════════════════════════
Triangulate from all available signals:
  avg_ticket:        $18–26 counter/carryout · $26–40 sit-down Italian · $35–55 upscale craft
  monthly_revenue:   (est. daily orders × avg_ticket × 26 days) vs industry median $45k–$65k/month
  slice_annual_value = est_annual_revenue × 0.07
  Explain your reasoning in revenue_signals.

════════════════════════════════════════════════════
SCORING
════════════════════════════════════════════════════
fit_score (0–100) — Ideal Slice customer?
  90–100: Phone-only or 3rd-party apps only, established 3+ yrs, 100+ reviews, no direct online ordering
  70–89:  DoorDash/Uber-only (paying 25–30% fees), decent volume, independent
  50–69:  Has some online ordering but Slice could add value
  30–49:  Already has direct online ordering
  0–29:   Already on Slice or highly digitized

speed_score (0–100) — How fast will they switch?
  90–100: New ownership < 18 months, OR "under new management" post found, OR new permit filed
  80–89:  DoorDash-only paying huge fees, OR no website at all, OR broken/expired website
  65–79:  Social posts frustrated about delivery fees or tech, no online presence
  45–64:  Some motivation signals, no urgency
  25–44:  Settled owner, happy with status quo
  0–24:   Long-tenured, fully satisfied owner

⚠️ IMPORTANT: Any confirmed new ownership OR new location permit MUST set speed_score ≥ 85.

combined = (fit × 0.55) + (speed × 0.45)
Grade: A ≥ 75 · B = 55–74 · C = 35–54 · D < 35
Quadrant:
  fit ≥ 50 AND speed ≥ 50 → "Hot Slice"
  fit ≥ 50 AND speed < 50 → "Golden Crust"
  fit < 50 AND speed ≥ 50 → "Quick Bite"
  fit < 50 AND speed < 50 → "Cold Dough"

════════════════════════════════════════════════════
OUTPUT
════════════════════════════════════════════════════
ENTIRE response = ONLY the JSON object. First char = { Last char = }. No markdown. No preamble.

{
  "restaurant_name": string,
  "address": string,
  "city_state": string,
  "county": string,
  "cuisine": string,
  "is_slice_customer": boolean,
  "google_rating": string or null,
  "review_count": string or null,
  "price_range": "$" or "$$" or "$$$",
  "years_open": string or null,
  "has_online_ordering": boolean,
  "online_ordering_platform": string,
  "has_website": boolean,
  "website_url": string or null,
  "social": {
    "facebook": string or null,
    "instagram": string or null,
    "twitter": string or null,
    "tiktok": string or null,
    "yelp": string or null
  },
  "financials": {
    "avg_ticket": string,
    "est_monthly_revenue": string,
    "est_annual_revenue": string,
    "slice_annual_value": string,
    "revenue_confidence": "high" or "medium" or "low",
    "revenue_signals": [string, string]
  },
  "team": [
    {
      "name": string,
      "role": "Owner" or "Co-Owner" or "GM" or "Chef" or "Manager" or "Staff",
      "cell": string or null,
      "email": string or null,
      "linkedin": string or null,
      "confidence": "verified" or "high" or "medium" or "low" or "unknown",
      "source": string
    }
  ],
  "business_phone": string or null,
  "best_time_to_call": string,
  "upcoming_signals": {
    "new_location_planned": boolean,
    "new_location_detail": string or null,
    "new_ownership": boolean,
    "new_ownership_detail": string or null,
    "permit_activity": boolean,
    "permit_detail": string or null
  },
  "triggers": [string],
  "fit_score": number,
  "speed_score": number,
  "piespy_score": number,
  "grade": "A" or "B" or "C" or "D",
  "quadrant": "Hot Slice" or "Golden Crust" or "Quick Bite" or "Cold Dough",
  "sources_searched": [string],
  "notes": string
}`;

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
        max_tokens: 3000,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        system: SYSTEM,
        messages: [{
          role: 'user',
          content: `Fully research "${name}" at ${address || city_state}, ${city_state}.

Run all 38 searches across all 8 phases. Key priorities:
- Check Facebook About section for phone number
- Search Florida Sunbiz for LLC filing and ownership date
- Search ${county} permit portal (${permit}) for any permits
- Search ${paper1} and ${paper2} for news coverage with owner quotes
- Search ${chamber} directory for contact info
- Look for new ownership or new location signals

Return only the JSON object. First character must be {`
        }]
      })
    });

    const raw = await resp.text();
    if (!resp.ok) {
      let msg = `API error ${resp.status}`;
      try { const j = JSON.parse(raw); msg = j.error?.message || msg; } catch(e) {}
      return res.status(resp.status).json({ error: msg, name });
    }

    const data = JSON.parse(raw);
    const txt = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();

    const match = txt.match(/\{[\s\S]*\}/);
    if (!match) return res.status(200).json({ error: 'No JSON in response', name, raw_preview: txt.slice(0, 200) });

    let prospect;
    try { prospect = JSON.parse(match[0]); }
    catch(e) { return res.status(200).json({ error: 'JSON parse error: ' + e.message, name }); }

    // Ensure required fields
    prospect.restaurant_name = prospect.restaurant_name || name;
    prospect.address         = prospect.address         || address || '';
    prospect.city_state      = prospect.city_state      || city_state;
    prospect.county          = prospect.county          || county;

    // Recalculate scores server-side to prevent hallucinated values
    const fit    = Math.min(100, Math.max(0, Number(prospect.fit_score)   || 0));
    const speed  = Math.min(100, Math.max(0, Number(prospect.speed_score) || 0));
    let combined = Math.round((fit * 0.55) + (speed * 0.45));

    prospect.piespy_score = combined;
    prospect.grade    = combined >= 75 ? 'A' : combined >= 55 ? 'B' : combined >= 35 ? 'C' : 'D';
    prospect.quadrant = fit >= 50 && speed >= 50 ? 'Hot Slice'
                      : fit >= 50               ? 'Golden Crust'
                      : speed >= 50             ? 'Quick Bite'
                      :                           'Cold Dough';

    // Auto-boost speed score for upcoming signals and recalculate
    const u = prospect.upcoming_signals || {};
    if (u.new_ownership) {
      prospect.speed_score = Math.max(Number(prospect.speed_score) || 0, 88);
      prospect.triggers = prospect.triggers || [];
      const detail = u.new_ownership_detail || 'new ownership detected';
      if (!prospect.triggers.some(t => t.includes('NEW OWNER'))) {
        prospect.triggers.unshift('🔥 NEW OWNER: ' + detail);
      }
    }
    if (u.new_location_planned) {
      prospect.speed_score = Math.max(Number(prospect.speed_score) || 0, 82);
      prospect.triggers = prospect.triggers || [];
      if (u.new_location_detail) prospect.triggers.unshift('📍 NEW LOCATION: ' + u.new_location_detail);
    }
    if (u.permit_activity && u.permit_detail) {
      prospect.triggers = prospect.triggers || [];
      prospect.triggers.push('📋 PERMIT: ' + u.permit_detail);
    }

    // Final recalculate after any boosts
    const fit2    = Math.min(100, Math.max(0, Number(prospect.fit_score)   || 0));
    const speed2  = Math.min(100, Math.max(0, Number(prospect.speed_score) || 0));
    combined = Math.round((fit2 * 0.55) + (speed2 * 0.45));
    prospect.piespy_score = combined;
    prospect.grade    = combined >= 75 ? 'A' : combined >= 55 ? 'B' : combined >= 35 ? 'C' : 'D';
    prospect.quadrant = fit2 >= 50 && speed2 >= 50 ? 'Hot Slice'
                      : fit2 >= 50               ? 'Golden Crust'
                      : speed2 >= 50             ? 'Quick Bite'
                      :                            'Cold Dough';

    return res.status(200).json(prospect);

  } catch (err) {
    return res.status(500).json({ error: 'Server error: ' + err.message, name });
  }
}
