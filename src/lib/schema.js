// Shared (client + server): describes every editable field. The dashboard UI is generated from it
// and the server uses the same description to sanitize whatever is saved.
const T = (k, l, o = {}) => ({ k, l, t: "text", ...o });
const A = (k, l, o = {}) => ({ k, l, t: "area", ...o });
const U = (k, l, o = {}) => ({ k, l, t: "url", ...o });
const M = (k, l, kind = "image", o = {}) => ({ k, l, t: "media", kind, ...o });
const S = (k, l, options, o = {}) => ({ k, l, t: "select", options, ...o });
const G = (k, l, fields) => ({ k, l, t: "group", fields });
const R = (k, l, fields, o = {}) => ({ k, l, t: "array", fields, ...o });
const ID = () => ({ k: "id", t: "id" });

const TONE = [["gold", "ذهبي"], ["peach", "خوخي"], ["pink", "وردي"]];
const TONE_SVC = [...TONE, ["solid", "ذهبي مصمت"]];
const ICONS_TILE = [["film", "مونتاج"], ["play", "تشغيل"], ["script", "سكريبت"], ["megaphone", "ميجافون"]];
const ICONS_BRAND = [["mic", "ميكروفون"], ["leaf", "ورقة"], ["bag", "شنطة"], ["star", "نجمة"]];
const ICONS_CHIP = [["bolt", "برق"], ["hd", "HD"], ["shield", "درع"], ["star", "نجمة"]];
const ICONS_SVC = [["editor", "مونتاج"], ["reel", "ريلز"], ["scriptpen", "سكريبت"], ["phone", "موبايل"], ["micclip", "ميكروفون"]];

export const SECTION_LABELS = { hero: "الهيرو", tiles: "التخصصات", brands: "البراندات", stats: "الأرقام", about: "عني", works: "معرض الأعمال", services: "الخدمات", steps: "خطوات الشغل", reviews: "آراء العملاء", contact: "التواصل" };
export const SECTION_IDS = Object.keys(SECTION_LABELS);

export const SCHEMA = [
  { k: "SITE", l: "بيانات الموقع", t: "group", fields: [
    T("name", "اسم الموقع"), T("nameShort", "الاسم في الهيدر"), T("nameSub", "السطر الصغير تحت الاسم"), T("owner", "اسم صاحبة الموقع"), T("role", "الوظيفة"),
    T("title", "عنوان الصفحة (SEO)", { max: 120 }), A("description", "وصف الموقع (SEO)", { max: 300 }), { k: "keywords", l: "كلمات مفتاحية (افصل بفاصلة)", t: "tags" },
    M("logo", "اللوجو", "image", { maxW: 512 }), M("ogImage", "صورة المشاركة (OG)", "image", { maxW: 1200 }), T("copyright", "حقوق النشر"),
  ] },
  { k: "CONTACT_LINKS", l: "التواصل واللينكات", t: "group", fields: [
    T("whatsapp", "رقم واتساب (أرقام فقط مع كود الدولة)", { digits: true, max: 20 }), T("whatsappText", "رسالة واتساب الافتراضية"), U("instagram", "إنستجرام"), U("tiktok", "تيك توك"),
  ] },
  { k: "SECTIONS", l: "ترتيب الأقسام", t: "sections" },
  { k: "NAV", l: "قائمة التنقل", t: "array", max: 8, titleKey: "label", fields: [T("label", "الاسم"), T("href", "الرابط (مثال #works)", { max: 60 })] },
  { k: "HERO", l: "الهيرو", t: "group", fields: [
    M("image", "صورة الهيرو", "image", { maxW: 1600 }), T("alt", "وصف الصورة (SEO)"), G("badge", "الشارة العلوية", [T("text", "النص"), T("place", "المكان")]),
    T("brand", "اسم البراند"), A("title", "العنوان الرئيسي", { max: 160 }), A("text", "النص", { max: 300 }),
    G("primary", "الزر الأساسي", [T("label", "نص الزر"), T("text", "رسالة واتساب")]), G("secondary", "الزر الثانوي", [T("label", "نص الزر"), T("href", "الرابط", { max: 60 })]),
  ] },
  { k: "TILES", l: "التخصصات (أيقونات الهيرو)", t: "array", fixed: true, titleKey: "label", fields: [T("label", "الاسم"), S("icon", "الأيقونة", ICONS_TILE), S("tone", "اللون", [["gold", "ذهبي"], ["pink", "وردي"]])] },
  { k: "BRANDS", l: "البراندات", t: "group", fields: [T("eyebrow", "العنوان الصغير"), T("title", "العنوان"), R("items", "البراندات", [T("name", "الاسم"), S("icon", "الأيقونة", ICONS_BRAND)], { max: 20, titleKey: "name" })] },
  { k: "STATS", l: "الأرقام", t: "array", fixed: true, titleKey: "label", fields: [T("value", "الرقم", { max: 12 }), T("label", "الوصف"), S("tone", "اللون", TONE)] },
  { k: "ABOUT", l: "عني", t: "group", fields: [
    T("badge", "الشارة"), T("role", "المسمى (إنجليزي)"), M("image", "الصورة", "image", { maxW: 600 }), T("alt", "وصف الصورة"), A("text", "النص", { max: 1200 }),
    R("chips", "المميزات", [T("label", "النص"), S("icon", "الأيقونة", ICONS_CHIP)], { max: 4, titleKey: "label" }),
  ] },
  { k: "WORKS", l: "معرض الأعمال", t: "group", fields: [
    T("eyebrow", "العنوان الصغير"), T("title", "العنوان"), { k: "initial", l: "عدد الأعمال الظاهرة قبل (عرض المزيد)", t: "number", min: 2, max: 12 }, T("more", "نص زر عرض المزيد"), T("viewsWord", "كلمة المشاهدات"),
    R("filters", "الفلاتر (الأسماء فقط)", [{ k: "id", t: "id" }, T("label", "الاسم")], { fixed: true, titleKey: "label" }),
    R("items", "الأعمال", [
      ID(), M("video", "الفيديو (حتى 100MB)", "video", { cover: "cover" }), M("cover", "صورة الغلاف (تتلقط تلقائيا من الفيديو)", "image", { maxW: 640 }),
      T("title", "العنوان"), S("cat", "التصنيف", [["reels", "ريلز"], ["edit", "مونتاج"], ["ugc", "إعلانات UGC"], ["podcast", "بودكاست"]]), T("badge", "الشارة"), S("tone", "لون الشارة", [["gold", "ذهبي"], ["pink", "وردي"]]), T("views", "المشاهدات (مثال 1.2M)", { max: 12 }), U("href", "لينك خارجي (اختياري)"),
    ], { max: 40, titleKey: "title" }),
  ] },
  { k: "SERVICES", l: "الخدمات", t: "group", fields: [T("eyebrow", "العنوان الصغير"), T("title", "العنوان"), T("sub", "الوصف"), R("items", "الخدمات", [S("icon", "الأيقونة", ICONS_SVC), S("tone", "اللون", TONE_SVC), T("title", "العنوان"), T("text", "الوصف")], { max: 12, titleKey: "title" })] },
  { k: "STEPS", l: "خطوات الشغل", t: "group", fields: [T("eyebrow", "العنوان الصغير"), T("title", "العنوان"), R("items", "الخطوات", [T("n", "الرقم", { max: 3 }), S("tone", "اللون", TONE), T("text", "النص")], { max: 8, titleKey: "text" })] },
  { k: "REVIEWS", l: "آراء العملاء", t: "group", fields: [T("eyebrow", "العنوان الصغير"), T("title", "العنوان"), T("hint", "جملة السحب"), R("items", "الآراء", [
    T("name", "اسم العميل"), T("initial", "الحرف الأول", { max: 2 }), T("status", "الحالة (متصل الآن)"), A("in", "رسالة العميل"), T("inTime", "وقتها", { max: 12 }), A("out", "ردك"), T("outTime", "وقته", { max: 12 }), T("role", "وظيفة العميل"), T("project", "نوع المشروع"),
  ], { max: 12, titleKey: "name" })] },
  { k: "CTA", l: "قسم التواصل", t: "group", fields: [T("title", "العنوان"), T("text", "النص"), R("buttons", "الأزرار (الأسماء فقط)", [{ k: "id", t: "id" }, T("label", "الاسم")], { fixed: true, titleKey: "label" })] },
  { k: "FOOTER", l: "الفوتر", t: "group", fields: [T("text", "النص")] },
];

const ctrl = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const str = (v, max, d = "") => (typeof v === "string" ? v.replace(ctrl, "").slice(0, max) : d);
const rid = () => "i" + Math.random().toString(36).slice(2, 9);
const safeLink = (v) => v === "" || (/^(\/|#|https:\/\/|http:\/\/)/.test(v) && !v.startsWith("//") && !/\s/.test(v));

export function clean(f, v, d, ctx = {}) {
  switch (f.t) {
    case "text": { const s = str(v, f.max || 200, d).trim(); return f.digits ? s.replace(/\D/g, "") : s; }
    case "area": return str(v, f.max || 1000, d).trim();
    case "id": return typeof v === "string" && /^[a-z0-9_-]{1,24}$/.test(v) ? v : d || rid();
    case "url": { const s = str(v, 500, d).trim(); return safeLink(s) ? s : d || ""; }
    case "media": {
      const s = str(v, 600, d).trim();
      const ok = s === "" || (s.startsWith("/") && !s.startsWith("//") && !/\s\s/.test(s)) || (ctx.mediaBase && s.startsWith(ctx.mediaBase + "/"));
      return ok ? s : d || "";
    }
    case "select": return f.options.some(([o]) => o === v) ? v : d ?? f.options[0][0];
    case "number": { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(f.max ?? 1e6, Math.max(f.min ?? 0, n)) : d ?? f.min ?? 0; }
    case "bool": return !!v;
    case "tags": return Array.isArray(v) ? v.map((x) => str(x, 60).trim()).filter(Boolean).slice(0, 20) : d || [];
    case "group": { const o = { ...(d || {}) }; for (const s of f.fields) o[s.k] = clean(s, v?.[s.k], d?.[s.k], ctx); return o; }
    case "array": {
      if (!Array.isArray(v)) return d || [];
      const build = (it, base) => { const o = { ...(base || {}) }; for (const s of f.fields) o[s.k] = clean(s, it?.[s.k], base?.[s.k], ctx); return o; };
      if (f.fixed && d) return d.map((base, i) => build(v[i], base));
      return v.slice(0, f.max || 60).map((it) => build(it, undefined));
    }
    case "sections": {
      const seen = new Set(); const out = [];
      for (const s of Array.isArray(v) ? v : []) if (SECTION_IDS.includes(s?.id) && !seen.has(s.id)) { seen.add(s.id); out.push({ id: s.id, on: !!s.on }); }
      for (const id of SECTION_IDS) if (!seen.has(id)) out.push({ id, on: true });
      return out;
    }
    default: return d;
  }
}

export function sanitizeContent(input, defaults, mediaBase = "") {
  const out = { ...defaults };
  if (input && typeof input === "object") for (const f of SCHEMA) if (f.k in input) out[f.k] = clean(f, input[f.k], defaults[f.k], { mediaBase });
  out.SITE = { ...out.SITE, url: defaults.SITE.url };
  return out;
}

export function blank(fields) {
  const o = {};
  for (const f of fields) {
    o[f.k] = f.t === "select" ? f.options[0][0] : f.t === "group" ? blank(f.fields) : f.t === "array" || f.t === "tags" ? [] : f.t === "number" ? f.min ?? 0 : f.t === "id" ? rid() : "";
  }
  return o;
}
