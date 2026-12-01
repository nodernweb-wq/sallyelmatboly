import { getContent } from "@/lib/content";

// Plain-text summary for AI assistants / answer engines (GEO).
export async function GET() {
  const { SITE, ABOUT, SERVICES, STATS, STEPS, WORKS } = await getContent();
  const t = [
    `# ${SITE.name} – ${SITE.role} (${SITE.countryName})`, `> ${SITE.description}`, "", `Website: ${SITE.url}`, "",
    "## عن صاحبة الستوديو", ABOUT.text, "", "## الأرقام", ...STATS.map((s) => `- ${s.label}: ${s.value}`), "",
    "## الخدمات", ...SERVICES.items.map((s) => `- ${s.title}: ${s.text}`), "", "## خطوات الشغل", ...STEPS.items.map((s) => `${s.n} ${s.text}`), "",
    "## نوع الأعمال", ...WORKS.filters.filter((f) => f.id !== "all").map((f) => `- ${f.label}`),
  ].join("\n");
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
