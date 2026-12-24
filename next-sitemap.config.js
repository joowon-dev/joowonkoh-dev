const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const CONTENT_ROOT = path.join(process.cwd(), "content");
const SECTIONS = ["dev", "life"];

// Build a map of "/blog/<section>/<slug>" -> ISO publish date from frontmatter,
// so the sitemap reports each post's real date instead of the build timestamp.
function buildContentIndex() {
  const dateMap = {};
  const noindexPaths = [];
  for (const section of SECTIONS) {
    const dir = path.join(CONTENT_ROOT, section);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (!file.endsWith(".mdx")) continue;
      const slug = (file.replace(/\.mdx$/, "").match(/^(\d+)/) || [])[1] || file;
      const { data } = matter(fs.readFileSync(path.join(dir, file), "utf-8"));
      const loc = `/blog/${section}/${slug}`;
      if (data.date) dateMap[loc] = new Date(data.date).toISOString();
      if (data.noindex === true) noindexPaths.push(loc);
    }
  }
  return { dateMap, noindexPaths };
}

const { dateMap, noindexPaths } = buildContentIndex();

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://joowonkoh.com",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  outDir: "./public",
  /**
   * 내비게이션에서 감춘 페이지는 사이트맵에서도 뺀다.
   *
   * 목록에 없는 페이지가 검색 결과로만 잡히면, 들어온 사람이 사이트 안에서
   * 다시 찾아갈 길이 없다. 각 페이지의 metadata에도 noindex를 걸어 두었고
   * 여기서는 주소 자체를 흘리지 않는다.
   *
   * 이 목록은 src/lib/projects.ts의 hidden 항목과 Header.tsx의 hidden 항목을
   * 따라간다. 새로 감출 때 여기도 같이 넣어야 한다.
   */
  exclude: [
    ...noindexPaths,
    "/admin",
    "/admin/*",
    "/playground/typing-hoop",
    // 초대 링크가 닿는 곳. 코드마다 같은 페이지라 검색에 올릴 까닭이 없다.
    "/yourmealmymeal/join",
    "/yourmealmymeal/*/join",
    "/playground/doodle-dance",
    "/playground/gaebari-dance",
    "/playground/gaebari-glare",
    "/playground/paper-plane",
    "/playground/webswing",
    "/playground/sneaky-baseball",
    "/playground/desktroy",
    "/playground/desktop-fireworks",
    "/playground/desktop-shark",
    "/playground/desktop-chiikawa",
    "/playground/chiikawa-talk",
    "/playground/paste-gun",
    "/playground/desktop-tree",
    "/playground/desktop-cupid",
    "/playground/desktop-clawmachine",
    "/playground/my-tree",
    "/playground/sunchae",
    "/playground/sunchae/*",
    "/playground/egg-tray",
    "/playground/early-gift",
  ],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
  },
  transform: async (config, url) => {
    const loc = new URL(url, config.siteUrl).pathname;
    const isPost = loc.startsWith("/blog/") && loc.split("/").length === 4;
    return {
      loc: url,
      changefreq: isPost ? "monthly" : "weekly",
      priority: isPost ? 0.7 : 0.5,
      lastmod: dateMap[loc] || new Date().toISOString(),
    };
  },
};
