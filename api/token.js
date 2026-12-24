// Swaps the sign-in code for an access token. Uses the secret from Vercel's env settings.
const { cors } = require("./_tiktok");
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const { code, redirect_uri } = req.body || {};
  if (!code) return res.status(400).json({ error: "missing code" });
  const form = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY,
    client_secret: process.env.TIKTOK_CLIENT_SECRET,
    code, grant_type: "authorization_code", redirect_uri
  });
  const r = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form
  });
  const j = await r.json();
  // Only what the page needs goes back to the browser.
  res.status(r.status).json({ access_token: j.access_token, open_id: j.open_id, scope: j.scope, expires_in: j.expires_in, error: j.error, error_description: j.error_description });
};
