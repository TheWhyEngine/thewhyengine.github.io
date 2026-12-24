const { cors, bearer, tiktok } = require("./_tiktok");
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const r = await tiktok("/v2/post/publish/status/fetch/", bearer(req), { publish_id: (req.body || {}).publish_id });
  res.status(r.status).json(r.json);
};
