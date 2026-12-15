const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ASSETS_DIR = path.join(__dirname, "assets");

const VERSION = "2.0.5";
const POWERED_BY = "MANIFESTHUB";
const MANIFESTHUB_API_KEY = process.env.MANIFESTHUB_API_KEY || "";

const STEAM_CACHE = new Map();
const STEAM_CACHE_TTL_MS = 1000 * 60 * 30;

function loadJsonMap(fileName) {
  const candidates = [
    path.join(ASSETS_DIR, fileName),
    path.join(__dirname, fileName)
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      try {
        const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          return parsed;
        }
      } catch (err) {
        console.warn(`Failed to parse ${fileName} at ${filePath}:`, err && err.message ? err.message : err);
      }
    }
  }
  return {};
}

const APP_ACCESS_TOKENS = loadJsonMap("appaccesstokens.json");
const DEPOT_KEYS = loadJsonMap("depotkeys.json");

const GAMES = [
  { appId: "2358720", name: "Black Myth: Wukong", depots: 6, denuvo: true },
  { appId: "1245620", name: "Elden Ring", depots: 8, denuvo: false },
  { appId: "1091500", name: "Cyberpunk 2077", depots: 12, denuvo: false },
  { appId: "1817190", name: "Marvel Rivals", depots: 4, denuvo: false },
  { appId: "553850", name: "Helldivers 2", depots: 7, denuvo: false },
  { appId: "2567870", name: "Phantom Blade Zero", depots: 3, denuvo: false },
  { appId: "1172470", name: "Apex Legends", depots: 5, denuvo: false },
  { appId: "962400", name: "Granny", depots: 4, denuvo: false }
];

function escapeHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getDepotKeyForId(depotId) {
  const key = String(depotId || "").trim();
  if (!key) return null;
  return Object.prototype.hasOwnProperty.call(DEPOT_KEYS, key) ? DEPOT_KEYS[key] : null;
}

function getAppAccessToken(appId) {
  const id = String(appId || "").trim();
  if (!id) return null;
  return Object.prototype.hasOwnProperty.call(APP_ACCESS_TOKENS, id) ? APP_ACCESS_TOKENS[id] : null;
}

app.use((req, res, next) => {
  res.setHeader("X-DexLua-Version", VERSION);
  res.setHeader("X-Powered-By", POWERED_BY);
  next();
});

function buildGameRecord(rawAppId, known = null) {
  const appId = String(rawAppId || "").replace(/\D/g, "");
  if (!appId) return null;
  const depots = known ? known.depots : 2;
  const denuvo = known ? Boolean(known.denuvo) : false;
  const accessToken = getAppAccessToken(appId);
  return {
    appId,
    name: known ? known.name : `Steam App ${appId}`,
    depots,
    denuvo,
    accessToken,
    hasAccessToken: Boolean(accessToken),
    version: VERSION,
    poweredBy: POWERED_BY,
    url: `/game/${appId}`,
    headerUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg`
  };
}

function findGameMatches(rawQuery) {
  const q = String(rawQuery || "").trim().toLowerCase();
  const digits = q.replace(/\D/g, "");

  let matches = q
    ? GAMES.filter((g) => g.appId.includes(q) || g.name.toLowerCase().includes(q)).map((g) => buildGameRecord(g.appId, g))
    : GAMES.map((g) => buildGameRecord(g.appId, g));

  if (digits && !matches.some((g) => g.appId === digits)) {
    const known = GAMES.find((g) => g.appId === digits) || null;
    matches = [buildGameRecord(digits, known), ...matches];
  }

  return { q, matches };
}

async function fetchUniversalSteamMeta(appId, fallbackRecord) {
  const cached = STEAM_CACHE.get(appId);
  if (cached && Date.now() - cached.ts < STEAM_CACHE_TTL_MS) {
    return cached.data;
  }

  const baseData = {
    id: appId,
    title: fallbackRecord.name,
    version: "Latest",
    updated: "Live",
    status: "Online",
    drm: fallbackRecord.denuvo ? "Has Denuvo" : "Clean",
    features: ["Single-player", "Virus Total Clean"],
    image: fallbackRecord.headerUrl,
    dlcs: [],
    description: `Generate ${fallbackRecord.name} (AppID: ${appId}) SteamTools Lua script and inspect manifest/depot details.`,
    requirements: { minimum: "", recommended: "" },
    genres: []
  };

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const resp = await fetch(`https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(appId)}`, {
      signal: ctrl.signal
    });
    clearTimeout(timer);

    if (resp.ok) {
      const json = await resp.json();
      const entry = json && json[appId];
      if (entry && entry.success && entry.data) {
        const d = entry.data;
        const feats = Array.isArray(d.categories) ? d.categories.map((c) => c.description).filter(Boolean) : [];
        feats.push("Virus Total Clean");

        const merged = {
          id: appId,
          title: d.name || baseData.title,
          version: "Latest",
          updated: (d.release_date && d.release_date.date) || "Live",
          status: "Online",
          drm: fallbackRecord.denuvo ? "Has Denuvo" : "Clean",
          features: [...new Set(feats)],
          image: d.header_image || baseData.image,
          dlcs: Array.isArray(d.dlc) ? d.dlc.map((dlcId) => ({ id: String(dlcId), name: `DLC ${dlcId}` })) : [],
          description: d.short_description || baseData.description,
          requirements: {
            minimum: (d.pc_requirements && d.pc_requirements.minimum) || "",
            recommended: (d.pc_requirements && d.pc_requirements.recommended) || ""
          },
          genres: Array.isArray(d.genres) ? d.genres.map((g) => g.description).filter(Boolean) : []
        };
        STEAM_CACHE.set(appId, { ts: Date.now(), data: merged });
        return merged;
      }
    }
  } catch (_) {
    // Fallback cleanly when offline or timed out
  }

  STEAM_CACHE.set(appId, { ts: Date.now(), data: baseData });
  return baseData;
}

function resolveMainHtml() {
  const candidates = [
    path.join(__dirname, "public", "index.html"),
    path.join(__dirname, "Help — first.txt"),
    path.join(__dirname, "Help_4.txt"),
    path.join(__dirname, "public", "Help — first.txt")
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) return filePath;
  }
  return null;
}

function resolveAssetFile(reqPath) {
  const safeName = path.basename(String(reqPath || ""));
  if (!safeName) return null;

  const candidates = [
    path.join(ASSETS_DIR, safeName),
    path.join(ASSETS_DIR, "chunks", safeName),
    path.join(ASSETS_DIR, "media", safeName)
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function renderSubPage({ title, tag, subtitle, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="version" content="${VERSION}"/>
  <meta name="powered-by" content="${POWERED_BY}"/>
  <title>${escapeHtml(title)} - DexLua</title>
  <style>
    :root { --accent: #00e5ff; --bg: #08090d; --surface: #0f111a; }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--bg); color: #f1f5f9; font-family: system-ui, -apple-system, sans-serif; padding: 28px 20px; line-height: 1.6; }
    .wrap { max-width: 880px; margin: 0 auto; }
    .top-nav { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; margin-bottom: 24px; font-size: 14px; }
    .top-nav a { color: #94a3b8; text-decoration: none; padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.02); }
    .top-nav a:hover { color: #fff; border-color: rgba(0,229,255,0.35); }
    .card { background: var(--surface); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 28px; }
    .tag { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); }
    h1 { margin: 8px 0 10px; font-size: 30px; color: #fff; }
    p.sub { color: #94a3b8; margin: 0 0 22px; }
    .panel { background: #08090d; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 16px; margin-top: 14px; color: #cbd5e1; }
    .meta-foot { margin-top: 20px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: #64748b; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="top-nav">
      <a href="/">Home</a>
      <a href="/guide">Guide</a>
      <a href="/faq">FAQ</a>
      <a href="/changelog">Changelog</a>
      <a href="/favorites">Favorites</a>
      <a href="/about">About</a>
      <a href="/terms">Terms</a>
      <a href="/privacy">Privacy</a>
      <a href="/takedown">Takedown</a>
    </nav>
    <div class="card">
      <span class="tag">${escapeHtml(tag)}</span>
      <h1>${escapeHtml(title)}</h1>
      <p class="sub">${escapeHtml(subtitle)}</p>
      ${bodyHtml}
      <div class="meta-foot">VERSION: ${VERSION} &bull; POWERED_BY: ${POWERED_BY}</div>
    </div>
  </div>
</body>
</html>`;
}

// Vercel Insights compatibility endpoints
app.get("/_vercel/insights/script.js", (req, res) => {
  res.type("application/javascript; charset=utf-8").send("/* vercel insights stub */");
});

app.all("/_vercel/insights", (req, res) => {
  res.status(204).end();
});

app.use("/_vercel/insights", (req, res) => {
  if (req.path.endsWith(".js")) {
    return res.type("application/javascript; charset=utf-8").send("/* vercel insights stub */");
  }
  return res.status(204).end();
});

// Serve static assets from ./assets
app.use("/_next/static", (req, res) => {
  const filePath = resolveAssetFile(req.path);
  if (!filePath) {
    return res.status(404).type("text/plain").send("Asset not found in assets");
  }
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".js") res.type("application/javascript; charset=utf-8");
  else if (ext === ".css") res.type("text/css; charset=utf-8");
  else if (ext === ".woff2") res.type("font/woff2");
  return res.sendFile(filePath);
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const mainFile = resolveMainHtml();
  if (!mainFile) {
    return res.status(404).send("Main HTML file not found. Place public/index.html or Help — first.txt in the project.");
  }
  return res.type("html").send(fs.readFileSync(mainFile, "utf8"));
});

app.get("/api/meta", (req, res) => {
  res.json({
    version: VERSION,
    poweredBy: POWERED_BY,
    gamesCount: GAMES.length,
    appTokensLoaded: Object.keys(APP_ACCESS_TOKENS).length,
    depotKeysLoaded: Object.keys(DEPOT_KEYS).length
  });
});

app.get("/api/lookup", (req, res) => {
  const appId = String(req.query.appId || req.query.appid || "").replace(/\D/g, "");
  const depotId = String(req.query.depotId || req.query.depotid || "").replace(/\D/g, "");
  const manifestId = String(req.query.manifestId || req.query.manifestid || "").trim();

  const accessToken = appId ? getAppAccessToken(appId) : null;
  const depotKey = depotId ? getDepotKeyForId(depotId) : null;

  res.json({
    ok: true,
    version: VERSION,
    poweredBy: POWERED_BY,
    appId: appId || null,
    accessToken,
    hasAccessToken: Boolean(accessToken),
    depotId: depotId || null,
    depotKey,
    hasDepotKey: Boolean(depotKey),
    manifestId: manifestId || null
  });
});

app.get("/api/suggest", (req, res) => {
  const { q, matches } = findGameMatches(req.query.q);
  res.json({
    version: VERSION,
    poweredBy: POWERED_BY,
    query: q,
    count: matches.length,
    suggestions: matches
  });
});

app.get("/api/game", (req, res) => {
  const { q, matches } = findGameMatches(req.query.q);
  res.json({
    version: VERSION,
    poweredBy: POWERED_BY,
    query: q,
    count: matches.length,
    games: matches
  });
});

app.get("/api/game/:appId", async (req, res) => {
  const appId = String(req.params.appId || "").replace(/\D/g, "");
  if (!appId) {
    return res.status(400).json({ ok: false, error: "Invalid AppID" });
  }
  const known = GAMES.find((g) => g.appId === appId) || null;
  const record = buildGameRecord(appId, known);
  const meta = await fetchUniversalSteamMeta(appId, record);
  return res.json({
    ok: true,
    version: VERSION,
    poweredBy: POWERED_BY,
    record,
    meta
  });
});

app.get("/api/manifest", async (req, res) => {
  const depotId = String(req.query.depotid || "").trim();
  const manifestId = String(req.query.manifestid || "").trim();

  if (!MANIFESTHUB_API_KEY) {
    return res.status(500).json({
      ok: false,
      version: VERSION,
      poweredBy: POWERED_BY,
      error: "MANIFESTHUB_API_KEY environment variable is not configured."
    });
  }

  if (!depotId || !manifestId) {
    return res.status(400).json({
      ok: false,
      version: VERSION,
      poweredBy: POWERED_BY,
      error: "Both depotid and manifestid query parameters are required."
    });
  }

  const targetUrl =
    `https://api.manifesthub2.filegear-sg.me/manifest?apikey=${encodeURIComponent(MANIFESTHUB_API_KEY)}` +
    `&depotid=${encodeURIComponent(depotId)}&manifestid=${encodeURIComponent(manifestId)}`;

  try {
    const upstream = await fetch(targetUrl);
    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const buf = Buffer.from(await upstream.arrayBuffer());

    res.status(upstream.status);
    res.setHeader("X-Manifest-DepotId", depotId);
    res.setHeader("X-Manifest-Id", manifestId);
    res.type(contentType);
    return res.send(buf);
  } catch (err) {
    return res.status(502).json({
      ok: false,
      version: VERSION,
      poweredBy: POWERED_BY,
      error: "Failed to reach ManifestHub endpoint",
      details: err && err.message ? err.message : String(err)
    });
  }
});

async function handleUniversalGameRoute(req, res) {
  const appId = String(req.params.appId || "").replace(/\D/g, "");
  if (!appId) {
    return res.status(400).send("Invalid AppID");
  }

  const known = GAMES.find((g) => g.appId === appId) || null;
  const record = buildGameRecord(appId, known);
  const meta = await fetchUniversalSteamMeta(appId, record);

  const denuvoBanner = record.denuvo
    ? `<div class="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4 mb-5 text-sm text-slate-300">
         <strong class="text-rose-300">Denuvo Offline Unlock Required:</strong> Unlocking the manifest alone is not enough for Denuvo titles.
       </div>`
    : "";

  const featuresHtml = (meta.features || [])
    .map((f) => `<div class="flex items-center gap-2 text-slate-300 text-sm"><div class="w-1.5 h-1.5 bg-accent rounded-full"></div>${escapeHtml(f)}</div>`)
    .join("");

  const dlcsHtml = Array.isArray(meta.dlcs) && meta.dlcs.length
    ? meta.dlcs.map((d) => `<div class="flex justify-between text-xs py-1.5 border-b border-white/5"><span class="text-slate-300">${escapeHtml(d.name)}</span><span class="font-mono text-cyan-400">AppID ${escapeHtml(d.id)}</span></div>`).join("")
    : `<div class="text-xs text-slate-500">No additional DLCs reported for AppID ${escapeHtml(appId)}.</div>`;

  const reqHtml = (meta.requirements && (meta.requirements.minimum || meta.requirements.recommended))
    ? `<div class="text-xs text-slate-400 space-y-2 mt-3">${meta.requirements.minimum || ""}${meta.requirements.recommended || ""}</div>`
    : `<div class="text-xs text-slate-500 mt-3">No separate system requirements block returned for AppID ${escapeHtml(appId)}.</div>`;

  const initialLua = `addappid(${appId})${record.accessToken ? `\n-- Access Token: ${record.accessToken}` : ""}\n-- POWERED_BY: ${POWERED_BY}`;

  return res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <link rel="stylesheet" href="/_next/static/chunks/511705593106cc21.css" data-precedence="next"/>
  <title>${escapeHtml(meta.title)} - Manifest Lua Generator | DexLua</title>
</head>
<body class="font-sans antialiased bg-[#08090d] text-slate-100 selection:bg-cyan-400/25 selection:text-cyan-50">
  <main class="min-h-screen bg-[#08090d] text-white flex flex-col items-center">
    <header class="w-full border-b border-white/5 bg-[#08090d]/90 py-4 px-6">
      <div class="max-w-5xl mx-auto flex items-center justify-between">
        <a href="/" class="text-lg font-bold text-white">DexLua</a>
        <nav class="flex items-center gap-4 text-sm text-slate-400">
          <a href="/" class="hover:text-white">Home</a>
          <a href="/guide" class="hover:text-white">Guide</a>
          <a href="/faq" class="hover:text-white">FAQ</a>
          <a href="/favorites" class="hover:text-white">Favorites</a>
        </nav>
      </div>
    </header>

    <div class="flex-1 w-full max-w-5xl p-6 pt-10 flex flex-col md:flex-row gap-8">
      <div class="flex flex-col gap-4 w-full md:w-1/3">
        <div class="rounded-xl overflow-hidden border border-white/10 bg-surface">
          <img src="${escapeHtml(meta.image)}" alt="${escapeHtml(meta.title)}" class="w-full h-44 object-cover"/>
          <div class="p-4">
            <h2 class="text-xl font-semibold text-white">${escapeHtml(meta.title)}</h2>
            <p class="text-slate-400 text-xs mt-1 font-mono">AppID: ${escapeHtml(appId)}</p>
          </div>
        </div>
        <div class="bg-surface border border-white/10 rounded-xl p-4 space-y-2 text-sm">
          <div class="flex justify-between"><span class="text-slate-400">Status</span><span class="text-emerald-400 font-semibold">${escapeHtml(meta.status)}</span></div>
          <div class="flex justify-between"><span class="text-slate-400">DRM</span><span class="text-slate-200">${escapeHtml(meta.drm)}</span></div>
          <div class="flex justify-between"><span class="text-slate-400">Updated</span><span class="text-slate-200">${escapeHtml(meta.updated)}</span></div>
          <div class="flex justify-between"><span class="text-slate-400">Access Token</span><span class="font-mono text-xs ${record.hasAccessToken ? "text-cyan-400" : "text-slate-500"}">${record.hasAccessToken ? "Loaded" : "None"}</span></div>
        </div>
      </div>

      <div class="flex-1 flex flex-col gap-6">
        ${denuvoBanner}
        <div class="bg-surface border border-white/10 rounded-xl p-6 space-y-4">
          <h1 class="text-2xl font-bold text-white">${escapeHtml(meta.title)}</h1>
          <p class="text-sm text-slate-400 leading-relaxed">${escapeHtml(meta.description)}</p>

          <div class="flex flex-wrap gap-2 pt-2">
            <button type="button" id="gen-lua-btn" class="px-4 py-2.5 rounded-lg bg-accent text-slate-950 font-semibold text-sm hover:bg-cyan-300">Generate Lua Script</button>
            <button type="button" id="copy-lua-btn" class="px-4 py-2.5 rounded-lg bg-slate-800 text-slate-200 font-semibold text-sm border border-slate-700 hover:bg-slate-700">Copy Lua</button>
            <button type="button" id="dl-lua-btn" class="px-4 py-2.5 rounded-lg bg-cyan-500/20 text-cyan-200 font-semibold text-sm border border-cyan-400/40 hover:bg-cyan-500/30">Download Lua</button>
            <button type="button" id="fav-toggle-btn" class="px-4 py-2.5 rounded-lg bg-slate-800 text-cyan-300 font-semibold text-sm border border-cyan-500/20 hover:bg-slate-700">Save Favorite</button>
          </div>

          <pre id="lua-preview" class="p-4 rounded-lg bg-[#050609] border border-white/10 text-cyan-300 text-xs overflow-x-auto font-mono">${escapeHtml(initialLua)}</pre>
        </div>

        <div class="bg-surface border border-white/10 rounded-xl p-6 space-y-3">
          <h3 class="text-base font-semibold text-white">Depot Key &amp; ManifestHub Fetch</h3>
          <div class="flex flex-wrap gap-2">
            <input id="depot-id-input" type="text" placeholder="Depot ID" class="px-3 py-2 rounded-lg bg-[#050609] border border-white/15 text-sm font-mono text-white"/>
            <input id="manifest-id-input" type="text" placeholder="Manifest ID" class="px-3 py-2 rounded-lg bg-[#050609] border border-white/15 text-sm font-mono text-white"/>
            <button type="button" id="check-key-btn" class="px-3.5 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-semibold text-slate-200">Check Depot Key</button>
            <button type="button" id="fetch-manifest-btn" class="px-3.5 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-sm font-semibold text-cyan-200">Fetch Manifest</button>
            <button type="button" id="clear-inputs-btn" class="px-3.5 py-2 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-slate-400 hover:text-white">Clear</button>
          </div>
          <pre id="manifest-box" class="p-3 rounded-lg bg-[#050609] border border-white/10 text-slate-300 text-xs overflow-x-auto font-mono">Ready. Enter Depot ID to check depotkeys.json or Depot ID + Manifest ID to call /api/manifest.</pre>
        </div>

        <div class="bg-surface border border-white/10 rounded-xl p-6">
          <h3 class="text-base font-semibold text-white mb-3">Included Features</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">${featuresHtml}</div>
        </div>

        <div class="bg-surface border border-white/10 rounded-xl p-6">
          <h3 class="text-base font-semibold text-white mb-2">DLCs</h3>
          <div>${dlcsHtml}</div>
        </div>

        <div class="bg-surface border border-white/10 rounded-xl p-6">
          <h3 class="text-base font-semibold text-white">System Requirements</h3>
          ${reqHtml}
        </div>
      </div>
    </div>
  </main>

  <script>
    (function () {
      var appId = ${JSON.stringify(appId)};
      var title = ${JSON.stringify(meta.title)};
      var accessToken = ${JSON.stringify(record.accessToken || "")};
      var luaBox = document.getElementById("lua-preview");
      var mBox = document.getElementById("manifest-box");
      var depotInput = document.getElementById("depot-id-input");
      var manifestInput = document.getElementById("manifest-id-input");

      function buildLua(depotId, depotKey) {
        var lines = ["addappid(" + appId + ")"];
        if (accessToken) lines.push("-- App Access Token: " + accessToken);
        if (depotId && depotKey) {
          lines.push("addappid(" + depotId + ", 1, \"" + depotKey + "\")");
        } else if (depotId) {
          lines.push("-- Depot ID: " + depotId + " (no key in depotkeys.json)");
        }
        lines.push("-- POWERED_BY: ${POWERED_BY}");
        return lines.join("\\n");
      }

      document.getElementById("gen-lua-btn").addEventListener("click", function () {
        var d = (depotInput.value || "").trim();
        if (!d) {
          luaBox.textContent = buildLua("", "");
          return;
        }
        fetch("/api/lookup?appId=" + encodeURIComponent(appId) + "&depotId=" + encodeURIComponent(d))
          .then(function (r) { return r.json(); })
          .then(function (data) {
            luaBox.textContent = buildLua(d, data && data.depotKey ? data.depotKey : "");
          });
      });

      document.getElementById("copy-lua-btn").addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(luaBox.textContent || "");
        }
      });

      document.getElementById("dl-lua-btn").addEventListener("click", function () {
        var blob = new Blob([luaBox.textContent || ""], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "dexlua_" + appId + ".lua";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });

      document.getElementById("clear-inputs-btn").addEventListener("click", function () {
        depotInput.value = "";
        manifestInput.value = "";
        luaBox.textContent = buildLua("", "");
        mBox.textContent = "Cleared. Ready for next Depot ID / Manifest ID.";
      });

      var favKey = "dexlua_favorites";
      var favBtn = document.getElementById("fav-toggle-btn");
      function getFavs() {
        try { return JSON.parse(localStorage.getItem(favKey) || "[]"); } catch (_) { return []; }
      }
      function syncFavLabel() {
        var saved = getFavs().some(function (x) { return String(x.appId) === appId; });
        favBtn.textContent = saved ? "Saved Favorite" : "Save Favorite";
      }
      favBtn.addEventListener("click", function () {
        var list = getFavs();
        var idx = list.findIndex(function (x) { return String(x.appId) === appId; });
        if (idx >= 0) list.splice(idx, 1);
        else list.push({ appId: appId, name: title, depots: ${Number(record.depots || 0)} });
        localStorage.setItem(favKey, JSON.stringify(list));
        syncFavLabel();
      });
      syncFavLabel();

      document.getElementById("check-key-btn").addEventListener("click", function () {
        var d = (depotInput.value || "").trim();
        if (!d) { mBox.textContent = "Enter a Depot ID first."; return; }
        fetch("/api/lookup?appId=" + encodeURIComponent(appId) + "&depotId=" + encodeURIComponent(d))
          .then(function (r) { return r.json(); })
          .then(function (data) {
            mBox.textContent = JSON.stringify(data, null, 2);
            if (data && data.depotKey) luaBox.textContent = buildLua(d, data.depotKey);
          })
          .catch(function (e) { mBox.textContent = "Lookup error: " + e; });
      });

      document.getElementById("fetch-manifest-btn").addEventListener("click", function () {
        var d = (depotInput.value || "").trim();
        var m = (manifestInput.value || "").trim();
        if (!d || !m) { mBox.textContent = "Enter both Depot ID and Manifest ID."; return; }
        mBox.textContent = "Requesting /api/manifest...";
        fetch("/api/manifest?depotid=" + encodeURIComponent(d) + "&manifestid=" + encodeURIComponent(m))
          .then(function (r) { return r.text(); })
          .then(function (txt) { mBox.textContent = txt.slice(0, 2000) || "(empty response)"; })
          .catch(function (e) { mBox.textContent = "Manifest error: " + e; });
      });
    })();
  </script>
</body>
</html>`);
}

app.get("/game/:appId", handleUniversalGameRoute);
app.get("/games/:appId", handleUniversalGameRoute);

app.get("/changelog", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Changelog",
    tag: "CHANGELOG",
    subtitle: `VERSION: ${VERSION} • POWERED_BY: ${POWERED_BY}`,
    bodyHtml: `<div class="panel"><strong>v2.0.5</strong> &mdash; Added .lua file download, input reset button, and <code>/api/game/:appId</code> JSON endpoint.</div>`
  }));
});

app.get("/guide", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Guide",
    tag: "GUIDE",
    subtitle: "Search any game title or Steam AppID, open its universal page, and generate Lua.",
    bodyHtml: `<div class="panel">Type a game name or paste any Steam AppID on the home page to open <code>/game/&lt;appId&gt;</code> dynamically.</div>`
  }));
});

app.get("/faq", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Frequently Asked Questions",
    tag: "FAQ",
    subtitle: "Quick answers about DexLua routes and lookups.",
    bodyHtml: `<div class="panel">Game pages are generated universally per AppID using live metadata, local <code>assets/*.json</code> keys, and <code>/api/manifest</code>.</div>`
  }));
});

app.get("/favorites", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Favorites",
    tag: "FAVORITES",
    subtitle: "Saved games from your browser localStorage.",
    bodyHtml: `
      <div id="fav-list" class="panel">Loading...</div>
      <script>
        (function () {
          var box = document.getElementById("fav-list");
          var list = [];
          try { list = JSON.parse(localStorage.getItem("dexlua_favorites") || "[]"); } catch (_) {}
          if (!list.length) {
            box.innerHTML = 'No favorites saved yet. Open any <a href="/game/1245620" style="color:#00e5ff;">game page</a> and click <strong>Save Favorite</strong>.';
            return;
          }
          box.innerHTML = list.map(function (g) {
            return '<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;">' +
              '<span><strong>' + g.name + '</strong> <code style="color:#94a3b8;">#' + g.appId + '</code></span>' +
              '<a href="/game/' + g.appId + '" style="color:#00e5ff;">Open -&gt;</a>' +
            '</div>';
          }).join("");
        })();
      </script>
    `
  }));
});

app.get("/about", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "About DexLua",
    tag: "ABOUT",
    subtitle: `VERSION: ${VERSION} • POWERED_BY: ${POWERED_BY}`,
    bodyHtml: `<div class="panel">DexLua serves the home UI, universal dynamic AppID game pages, and ManifestHub proxy endpoints on Node.js + Express.</div>`
  }));
});

app.get("/terms", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Terms of Service",
    tag: "TERMS",
    subtitle: "Usage terms for DexLua.",
    bodyHtml: `<div class="panel">Use responsibly and verify generated scripts and manifests before applying them locally.</div>`
  }));
});

app.get("/privacy", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Privacy Policy",
    tag: "PRIVACY",
    subtitle: "How browser and server data are handled.",
    bodyHtml: `<div class="panel">Favorites are stored locally in browser <code>localStorage</code>; <code>MANIFESTHUB_API_KEY</code> stays server-side in environment variables.</div>`
  }));
});

app.get("/takedown", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Takedown Requests",
    tag: "TAKEDOWN",
    subtitle: "Submit takedown or removal requests with the affected URL or AppID.",
    bodyHtml: `<div class="panel">Include the exact route or AppID and ownership details so the request can be reviewed.</div>`
  }));
});

app.listen(PORT, () => {
  console.log(`DexLua server (${VERSION} / ${POWERED_BY}) running on port ${PORT}`);
});
