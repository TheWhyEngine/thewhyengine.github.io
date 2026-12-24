const ORIGIN = "https://thewhyengine.github.io";
function cors(req, res) {
  res.setHeader("Access-Control-Allow-Origin", ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") { res.status(204).end(); return true; }
  if (req.method !== "POST") { res.status(405).json({ error: "POST only" }); return true; }
  return false;
}
function bearer(req) {
  const h = req.headers.authorization || "";
  return h.startsWith("Bearer ") ? h.slice(7) : null;
}
async function tiktok(path, token, body) {
  const r = await fetch("https://open.tiktokapis.com" + path, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(body || {})
  });
  return { status: r.status, json: await r.json() };
}
module.exports = { cors, bearer, tiktok };
