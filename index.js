const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const ASSETS_DIR = path.join(__dirname, "assets");

const GAMES = [
  { appId: "2358720", name: "Black Myth: Wukong", depots: 6, denuvo: true },
  { appId: "1245620", name: "Elden Ring", depots: 8, denuvo: false },
  { appId: "1091500", name: "Cyberpunk 2077", depots: 12, denuvo: false },
  { appId: "1817190", name: "Marvel Rivals", depots: 4, denuvo: false },
  { appId: "553850", name: "Helldivers 2", depots: 7, denuvo: false },
  { appId: "2567870", name: "Phantom Blade Zero", depots: 3, denuvo: false },
  { appId: "1172470", name: "Apex Legends", depots: 5, denuvo: false }
];

function findGameMatches(rawQuery) {
  const q = String(rawQuery || "").trim().toLowerCase();
  const digits = q.replace(/\D/g, "");
  let matches = q
    ? GAMES.filter((g) => g.appId.includes(q) || g.name.toLowerCase().includes(q))
    : GAMES.slice();

  if (digits && !matches.some((g) => g.appId === digits)) {
    matches = [
      { appId: digits, name: `Steam App ${digits}`, depots: 2, denuvo: false },
      ...matches
    ];
  }

  return {
    q,
    matches: matches.map((g) => ({
      ...g,
      url: `/game/${g.appId}`,
      headerUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appId}/header.jpg`
    }))
  };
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

function buildSearchFallbackScript() {
  return `
<script>
(function () {
  function wireSearch() {
    var input = document.querySelector('input[placeholder*="Search a game"]');
    if (!input) return;
    var container = input.parentElement;
    var button = container ? container.querySelector("button") : null;
    if (input.dataset.dexWired) return;
    input.dataset.dexWired = "1";

    var resultsBox = document.createElement("div");
    resultsBox.id = "dex-search-results";
    resultsBox.style.cssText = "position:absolute;left:0;right:0;top:calc(100% + 8px);background:#0f111a;border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:8px;z-index:60;display:none;text-align:left;box-shadow:0 12px 30px rgba(0,0,0,0.65);";
    if (container && container.parentElement) {
      container.parentElement.style.position = "relative";
      container.parentElement.appendChild(resultsBox);
    }

    function renderMatches(items, rawQuery) {
      var digits = String(rawQuery || "").replace(/\\D/g, "");
      var html = "";

      if (items && items.length) {
        html += items.slice(0, 6).map(function (g) {
          return '<a href="' + g.url + '" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;color:#f1f5f9;text-decoration:none;font-size:14px;border-bottom:1px solid rgba(255,255,255,0.05);">' +
            '<span><strong>' + g.name + '</strong> <span style="color:#94a3b8;font-family:monospace;font-size:12px;">#' + g.appId + '</span></span>' +
            '<span style="color:#00e5ff;font-size:12px;font-family:monospace;">' + g.depots + ' depots -></span>' +
          '</a>';
        }).join("");
      }

      if (digits) {
        var alreadyListed = items && items.some(function (g) { return g.appId === digits; });
        if (!alreadyListed) {
          html += '<a href="/game/' + digits + '" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:8px;color:#67f3ff;text-decoration:none;font-size:14px;">' +
            '<span>Open AppID <strong>' + digits + '</strong></span>' +
            '<span style="font-size:12px;font-family:monospace;">Go -></span>' +
          '</a>';
        }
      }

      if (!html) {
        html = '<div style="padding:10px 12px;color:#94a3b8;font-size:13px;">No matching game in preset list. Paste a numeric AppID and hit Enter to open /game/&lt;id&gt;.</div>';
      }

      resultsBox.innerHTML = html;
      resultsBox.style.display = "block";
    }

    function runSearch(goFirst) {
      var q = String(input.value || "").trim();
      var digits = q.replace(/\\D/g, "");
      if (!q) {
        resultsBox.style.display = "none";
        return;
      }
      fetch("/api/suggest?q=" + encodeURIComponent(q))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var list = (data && (data.suggestions || data.games)) || [];
          if (goFirst) {
            if (list.length) {
              window.location.href = list[0].url;
              return;
            }
            if (digits) {
              window.location.href = "/game/" + digits;
              return;
            }
          }
          renderMatches(list, q);
        })
        .catch(function () {
          if (goFirst && digits) {
            window.location.href = "/game/" + digits;
          } else {
            renderMatches([], q);
          }
        });
    }

    input.addEventListener("input", function () { runSearch(false); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        runSearch(true);
      }
    });
    if (button) {
      button.addEventListener("click", function (e) {
        e.preventDefault();
        runSearch(true);
      });
    }
    document.addEventListener("click", function (e) {
      if (!resultsBox.contains(e.target) && e.target !== input && e.target !== button) {
        resultsBox.style.display = "none";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireSearch);
  } else {
    wireSearch();
  }
  setTimeout(wireSearch, 600);
})();
</script>`;
}

function renderSubPage({ title, tag, subtitle, bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${title} - DexLua</title>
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
    pre { background: #08090d; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 16px; overflow-x: auto; color: #67f3ff; }
    button { background: var(--accent); color: #041014; border: 0; border-radius: 8px; padding: 8px 14px; font-weight: 600; cursor: pointer; }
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
      <span class="tag">${tag}</span>
      <h1>${title}</h1>
      <p class="sub">${subtitle}</p>
      ${bodyHtml}
    </div>
  </div>
</body>
</html>`;
}

// Serve Next.js static chunks, CSS, and fonts from ./assets with proper MIME types
app.use("/_next/static", (req, res) => {
  const filePath = resolveAssetFile(req.path);
  if (!filePath) {
    return res.status(404).type("text/plain").send("Asset not found in assets");
  }

  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".js") {
    res.type("application/javascript; charset=utf-8");
  } else if (ext === ".css") {
    res.type("text/css; charset=utf-8");
  } else if (ext === ".woff2") {
    res.type("font/woff2");
  }

  return res.sendFile(filePath);
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const mainFile = resolveMainHtml();
  if (!mainFile) {
    return res.status(404).send("Main HTML file not found. Place Help — first.txt or public/index.html in the project.");
  }
  const html = fs.readFileSync(mainFile, "utf8");
  const injected = html.includes("</body>")
    ? html.replace("</body>", `${buildSearchFallbackScript()}\n</body>`)
    : `${html}\n${buildSearchFallbackScript()}`;
  res.type("html").send(injected);
});

app.get("/api/suggest", (req, res) => {
  const { q, matches } = findGameMatches(req.query.q);
  res.json({
    query: q,
    count: matches.length,
    suggestions: matches
  });
});

app.get("/api/game", (req, res) => {
  const { q, matches } = findGameMatches(req.query.q);
  res.json({
    query: q,
    count: matches.length,
    games: matches
  });
});

app.get("/game/:appId", (req, res) => {
  const appId = String(req.params.appId || "").replace(/\D/g, "");
  if (!appId) {
    return res.status(400).send("Invalid AppID");
  }

  const found = GAMES.find((g) => g.appId === appId);
  const title = found ? found.name : `Steam App ${appId}`;
  const depots = found ? found.depots : 2;

  res.type("html").send(renderSubPage({
    title: `${title} (${appId})`,
    tag: `APPID // ${appId}`,
    subtitle: `Indexed Depots: ${depots}`,
    bodyHtml: `
      <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg" alt="${title}" style="border-radius:10px;margin:12px 0;max-width:460px;"/>
      <div style="margin:12px 0;">
        <button type="button" id="fav-btn">Save to Favorites</button>
        <span id="fav-status" style="margin-left:10px;font-size:13px;color:#67f3ff;"></span>
      </div>
      <h3>Lua Script Preview</h3>
      <pre>addappid(${appId})
-- Generated for AppID ${appId} via DexLua
-- Depots indexed: ${depots}</pre>
      <script>
        (function () {
          var key = "dexlua_favorites";
          var item = { appId: "${appId}", name: ${JSON.stringify(title)}, depots: ${depots} };
          var btn = document.getElementById("fav-btn");
          var status = document.getElementById("fav-status");
          function readFavs() {
            try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { return []; }
          }
          function refresh() {
            var exists = readFavs().some(function (x) { return x.appId === item.appId; });
            btn.textContent = exists ? "Saved in Favorites" : "Save to Favorites";
          }
          btn.addEventListener("click", function () {
            var list = readFavs();
            var idx = list.findIndex(function (x) { return x.appId === item.appId; });
            if (idx >= 0) {
              list.splice(idx, 1);
              status.textContent = "Removed from Favorites.";
            } else {
              list.push(item);
              status.textContent = "Added to Favorites.";
            }
            localStorage.setItem(key, JSON.stringify(list));
            refresh();
          });
          refresh();
        })();
      </script>
    `
  }));
});

app.get("/changelog", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Changelog",
    tag: "CHANGELOG",
    subtitle: "Recent updates across DexLua routes and manifest entries.",
    bodyHtml: `
      <div class="panel"><strong>v2.0.4</strong> &mdash; Added dedicated routes for /guide, /faq, /changelog, /favorites, /about, /terms, /privacy, and /takedown.</div>
      <div class="panel"><strong>v2.0.3</strong> &mdash; Updated AppID lookup endpoint (/api/game) and dynamic /game/:appId pages.</div>
    `
  }));
});

app.get("/guide", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Guide",
    tag: "GUIDE",
    subtitle: "How to search titles or AppIDs, preview Lua output, and save favorites.",
    bodyHtml: `
      <div class="panel"><strong>1. Search or Paste AppID:</strong> Use the search box on the home page by game name or numeric Steam AppID.</div>
      <div class="panel"><strong>2. Open the Game Route:</strong> Visit <code>/game/&lt;APP_ID&gt;</code> to view depot count, header artwork, and generated Lua lines.</div>
      <div class="panel"><strong>3. Track Favorites:</strong> Bookmark titles locally in your browser and review them anytime under <a href="/favorites" style="color:#00e5ff;">/favorites</a>.</div>
    `
  }));
});

app.get("/faq", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Frequently Asked Questions",
    tag: "FAQ",
    subtitle: "Quick answers about DexLua routes, lookups, and saved items.",
    bodyHtml: `
      <div class="panel"><strong>How do I open a specific game?</strong><br/>Go directly to <code>/game/&lt;APP_ID&gt;</code> or search from the home page.</div>
      <div class="panel"><strong>Where are favorites stored?</strong><br/>Favorites are saved in your browser's local storage on <a href="/favorites" style="color:#00e5ff;">/favorites</a>.</div>
      <div class="panel"><strong>How do I check API output?</strong><br/>Visit <a href="/api/game" style="color:#00e5ff;">/api/game</a> or pass a query like <code>/api/game?q=elden</code>.</div>
    `
  }));
});

app.get("/favorites", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Favorites",
    tag: "FAVORITES",
    subtitle: "Your saved games and AppIDs from this browser.",
    bodyHtml: `
      <div id="fav-list" class="panel">Loading saved favorites...</div>
      <script>
        (function () {
          var box = document.getElementById("fav-list");
          var list = [];
          try { list = JSON.parse(localStorage.getItem("dexlua_favorites") || "[]"); } catch (e) { list = []; }
          if (!list.length) {
            box.innerHTML = 'No favorites saved yet. Open any <a href="/game/1245620" style="color:#00e5ff;">game page</a> and click <strong>Save to Favorites</strong>.';
            return;
          }
          box.innerHTML = list.map(function (g) {
            return '<div style="padding:10px 0;border-bottom:1px solid rgba(255,255,255,0.08);display:flex;justify-content:space-between;align-items:center;">' +
              '<div><strong>' + g.name + '</strong> <span style="color:#94a3b8;font-family:monospace;">(AppID ' + g.appId + ')</span></div>' +
              '<a href="/game/' + g.appId + '" style="color:#00e5ff;">Open -></a>' +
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
    subtitle: "Web interface and lookup service for indexed Steam AppIDs and Lua previews.",
    bodyHtml: `<div class="panel">DexLua serves the main web front-end, game detail pages, JSON lookup API, and informational routes on a single Node.js Express server.</div>`
  }));
});

app.get("/terms", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Terms of Service",
    tag: "TERMS",
    subtitle: "Standard usage terms for accessing DexLua pages and endpoints.",
    bodyHtml: `<div class="panel">Use this service responsibly and verify any scripts or configurations before applying them to your local environment.</div>`
  }));
});

app.get("/privacy", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Privacy Policy",
    tag: "PRIVACY",
    subtitle: "How browser data and requests are handled.",
    bodyHtml: `<div class="panel">Saved favorites are stored locally in your browser via <code>localStorage</code>. No third-party GitHub links or external trackers are included on these routes.</div>`
  }));
});

app.get("/takedown", (req, res) => {
  res.type("html").send(renderSubPage({
    title: "Takedown Requests",
    tag: "TAKEDOWN",
    subtitle: "How to submit a notice regarding indexed entries or page content.",
    bodyHtml: `<div class="panel">Provide the exact URL or AppID along with ownership details so the affected entry can be reviewed and addressed promptly.</div>`
  }));
});

app.listen(PORT, () => {
  console.log(`DexLua server running on port ${PORT}`);
});
