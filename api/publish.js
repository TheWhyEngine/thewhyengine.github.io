const { cors, bearer, tiktok } = require("./_tiktok");
const ALLOWED_VIDEO_PREFIX = "https://thewhyengine.github.io/media/";
module.exports = async (req, res) => {
  if (cors(req, res)) return;
  const b = req.body || {};
  if (!String(b.video_url || "").startsWith(ALLOWED_VIDEO_PREFIX)) return res.status(400).json({ error: "video must come from the site" });
  const r = await tiktok("/v2/post/publish/video/init/", bearer(req), {
    post_info: {
      title: String(b.title || "").slice(0, 2200),
      privacy_level: b.privacy_level,
      disable_comment: !!b.disable_comment,
      disable_duet: !!b.disable_duet,
      disable_stitch: !!b.disable_stitch,
      brand_content_toggle: !!b.brand_content_toggle,
      brand_organic_toggle: !!b.brand_organic_toggle,
      is_aigc: true
    },
    source_info: { source: "PULL_FROM_URL", video_url: b.video_url }
  });
  res.status(r.status).json(r.json);
};
