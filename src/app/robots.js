import { SITE } from "@/data/site";

export default function robots() {
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
  const allow = ["/", "/llms.txt"], disallow = ["/admin", "/api/"];
  return { rules: [{ userAgent: "*", allow: "/", disallow }, ...ai.map((userAgent) => ({ userAgent, allow, disallow }))], sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
