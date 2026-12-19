import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Everyone may crawl everything. AI search and answer engines are named
 * explicitly so the site can be cited in AI Overviews, ChatGPT, Perplexity,
 * Claude and Gemini answers.
 *
 * Written by hand (not MetadataRoute.Robots) so it can carry a Content-Signal
 * line (contentsignals.org): content may be used for search, as AI answer input
 * and for AI training, because being known to AI systems brings enquiries.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

/** Sales demos and client tools: never indexed. */
// "/r$", "/r?" and "/r/" block only the review page, not future pages that start with r (e.g. /resources).
const privatePaths = ["/demo", "/p/", "/leads", "/r$", "/r?", "/r/", "/reviews", "/api/"];

const contentSignal = "search=yes, ai-input=yes, ai-train=yes";

const group = (agent: string) => [`User-Agent: ${agent}`, `Content-Signal: ${contentSignal}`, "Allow: /", ...privatePaths.map((p) => `Disallow: ${p}`), ""];

export function GET() {
  const lines = [
    "# ArqoraTech. Content signals: https://contentsignals.org/",
    ...group("*"),
    ...aiCrawlers.flatMap(group),
    `Host: ${siteUrl.host}`,
    `Sitemap: ${new URL("/sitemap.xml", siteUrl).toString()}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
