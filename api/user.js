const { cors, bearer } = require("./_tiktok");
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const r = await fetch("https://open.tiktokapis.com/v2/user/info/?fields=open_id,avatar_url,display_name", {
    headers: { Authorization: "Bearer " + bearer(req) }
  });
  res.status(r.status).json(await r.json());
};
