const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const GAMES = [
  { appId: "2358720", name: "Black Myth: Wukong", depots: 6, denuvo: true },
  { appId: "1245620", name: "Elden Ring", depots: 8, denuvo: false },
  { appId: "1091500", name: "Cyberpunk 2077", depots: 12, denuvo: false },
  { appId: "1817190", name: "Marvel Rivals", depots: 4, denuvo: false },
  { appId: "553850", name: "Helldivers 2", depots: 7, denuvo: false },
  { appId: "2567870", name: "Phantom Blade Zero", depots: 3, denuvo: false },
  { appId: "1172470", name: "Apex Legends", depots: 5, denuvo: false },
  { appId: "962400", name: "Custom Indexed Depot #962400", depots: 4, denuvo: false }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/game", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const matches = q
    ? GAMES.filter((g) => g.appId.includes(q) || g.name.toLowerCase().includes(q))
    : GAMES;

  res.json({
    query: q,
    count: matches.length,
    games: matches.map((g) => ({
      ...g,
      url: `/game/${g.appId}`,
      headerUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appId}/header.jpg`
    }))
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

  res.type("html").send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${title} (${appId}) - DexLua</title>
  <style>
    body { margin: 0; background: #08090d; color: #f1f5f9; font-family: system-ui, sans-serif; padding: 32px; }
    .box { max-width: 820px; margin: 0 auto; background: #0f111a; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 24px; }
    a { color: #00e5ff; text-decoration: none; }
    pre { background: #08090d; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 16px; overflow-x: auto; color: #67f3ff; }
  </style>
</head>
<body>
  <div class="box">
    <p><a href="/">&larr; Back to DexLua</a></p>
    <h1>${title}</h1>
    <p>AppID: <strong>${appId}</strong> &middot; Indexed Depots: <strong>${depots}</strong></p>
    <img src="https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/header.jpg" alt="${title}" style="border-radius:10px;margin:16px 0;"/>
    <h3>SteamTools Lua Preview</h3>
    <pre>addappid(${appId})
-- Generated for AppID ${appId} via DexLua
-- Depots indexed: ${depots}</pre>
  </div>
</body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`DexLua server running on port ${PORT}`);
});
