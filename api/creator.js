const { cors, bearer, tiktok } = require("./_tiktok");
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const r = await tiktok("/v2/post/publish/creator_info/query/", bearer(req), {});
  res.status(r.status).json(r.json);
};
