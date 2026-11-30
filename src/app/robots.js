import { SITE } from "@/data/site";

export default function robots() {
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
  return { rules: [{ userAgent: "*", allow: "/" }, ...ai.map((userAgent) => ({ userAgent, allow: ["/", "/llms.txt"] }))], sitemap: `${SITE.url}/sitemap.xml`, host: SITE.url };
}
