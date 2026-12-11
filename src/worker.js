// falsifiability.fyi: static page plus Markdown content negotiation.
// serve-the-source writes public/index.md beside public/index.html at build time;
// this hands it to clients that ask for text/markdown. Same rules as cyclefive.xyz:
// Vary: Accept on both branches, never match */*, q=0 is a refusal.
const MARKDOWN_TYPES = ["text/markdown", "text/x-markdown"]

function wantsMarkdown(accept) {
  if (!accept) return false
  for (const part of accept.split(",")) {
    const [rawType, ...params] = part.trim().split(";")
    if (!MARKDOWN_TYPES.includes(rawType.trim().toLowerCase())) continue
    const q = params.map((p) => p.trim().toLowerCase()).find((p) => p.startsWith("q="))
    if (q && parseFloat(q.slice(2)) === 0) return false
    return true
  }
  return false
}

function withVary(res) {
  const out = new Response(res.body, res)
  out.headers.append("Vary", "Accept")
  return out
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const isPage = !/\.[a-z0-9]+$/i.test(url.pathname) && (request.method === "GET" || request.method === "HEAD")
    if (!isPage || !wantsMarkdown(request.headers.get("Accept"))) return withVary(await env.ASSETS.fetch(request))
    const mdUrl = new URL(url)
    mdUrl.pathname = `${url.pathname.replace(/\/+$/, "")}/index.md`
    const md = await env.ASSETS.fetch(new Request(mdUrl, request))
    if (!md.ok) return withVary(await env.ASSETS.fetch(request))
    const out = new Response(md.body, md)
    out.headers.set("Content-Type", "text/markdown; charset=utf-8")
    out.headers.set("X-Content-Type-Options", "nosniff")
    out.headers.append("Vary", "Accept")
    return out
  },
}
