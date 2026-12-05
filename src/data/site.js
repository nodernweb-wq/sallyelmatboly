/* ==========================================================================
   SINGLE SOURCE OF TRUTH
   Every text, link, number, image path and section toggle of the website lives here.
   The future dashboard only needs to read/write this one object (e.g. to a database).
   ========================================================================== */

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://your-domain.com",
  lang: "ar", dir: "rtl", locale: "ar_EG",
  name: "The Podcaster Studio",
  nameShort: "The Podcaster",
  nameSub: "Studio",
  owner: "سالي",
  role: "مونتيرة وصانعة ريلز",
  country: "EG", countryName: "مصر",
  title: "The Podcaster Studio | مونتيرة ريلز وإعلانات UGC وبودكاست في مصر",
  description: "مونتيرة وصانعة محتوى في مصر بخبرة 8 سنين، بعمل ريلز وإعلانات UGC ومونتاج بودكاست للبراندات، وبكتب السكريبت وأسلّم الفيديو جاهز للنشر.",
  keywords: ["مونتاج ريلز", "مونتيرة في مصر", "مونتاج فيديو", "إعلانات UGC", "صانعة محتوى", "مونتاج بودكاست", "كتابة سكريبت", "ستوديو بودكاست", "The Podcaster Studio","sally elmatboly"],
  themeColor: "#12100e",
  ogImage: "/images/hero.webp", // replace with /og.jpg (1200x630) when you add one
  logo: "/images/logo.webp",
  copyright: "© 2018. كل الحقوق محفوظة.",
};

export const CONTACT_LINKS = {
  whatsapp: "201000000000", // TODO: digits only with country code
  whatsappText: "أهلاً، عندي فكرة مشروع وعايزة/عايز أتكلم معاكي.",
  instagram: "https://www.instagram.com/", // TODO
  tiktok: "https://www.tiktok.com/", // TODO
};

// Order here = order on the page. Set `on: false` to hide a section.
export const SECTIONS = [
  { id: "hero", on: true }, { id: "tiles", on: true }, { id: "brands", on: true }, { id: "stats", on: true },
  { id: "about", on: true }, { id: "works", on: true }, { id: "services", on: true }, { id: "steps", on: true },
  { id: "reviews", on: true }, { id: "contact", on: true },
];

export const NAV = [
  { label: "أعمالي", href: "#works" }, { label: "خدماتي", href: "#services" }, { label: "خطوات الشغل", href: "#steps" },
  { label: "آراء العملاء", href: "#reviews" }, { label: "تواصل معايا", href: "#contact" },
];

export const HERO = {
  image: "/images/hero.webp",
  alt: "سالي، مونتيرة وصانعة ريلز، صاحبة The Podcaster Studio",
  badge: { text: "يقبل مشاريع جديدة", place: "مصر" },
  brand: "The Podcaster Studio",
  title: "مونتاج ريلز يخلّي الناس تتفرج لآخر ثانية",
  text: "بعمل ريلز وإعلانات UGC للبراندات من 8 سنين، وبكتب السكريبت وأمنتج الفيديو بنفسي.",
  primary: { label: "ابدأ مشروعك", action: "whatsapp", text: "أهلاً، عايزة/عايز أبدأ مشروع جديد." },
  secondary: { label: "شوف شغلي", href: "#works" },
};

export const TILES = [
  { label: "مونتاج", icon: "film", tone: "gold" },
  { label: "ريلز", icon: "play", tone: "gold" },
  { label: "سكريبت", icon: "script", tone: "gold" },
  { label: "UGC", icon: "megaphone", tone: "pink" },
];

export const BRANDS = {
  eyebrow: "شراكات نجاح مستمرة", eyebrowIcon: "star", title: "براندات اشتغلت معاها",
  // sample names — replace with the real clients
  items: [
    { name: "قهوان كاست", icon: "mic" }, { name: "Glow Cosmetics", icon: "leaf" },
    { name: "Urban Wear", icon: "bag" }, { name: "Foodie Spot", icon: "star" },
  ],
};

export const STATS = [
  { value: "+8", label: "سنين خبرة", tone: "gold" },
  { value: "70+", label: "عميل", tone: "peach" },
  { value: "100+", label: "فيديو اتسلّم", tone: "gold" },
  { value: "2M+", label: "مشاهدة", tone: "pink" },
];

export const ABOUT = {
  badge: "عني", role: "Creative Director",
  image: "/images/hero.webp", alt: "صورة سالي",
  text: "أنا سالي، مونتيرة وصانعة محتوى بشتغل في الفيديو من 8 سنين. اشتغلت مع أكتر من 70 عميل، وبعمل مونتاج الفيديوهات والريلز وإعلانات الـ UGC، وبكتب السكريبت الأول، وبعدين أمنتج الفيديو وأسلّمه جاهز للنشر. عندي ستوديو اسمه The Podcaster Studio، وبشتغل فيه على الريلز والبودكاست.",
  chips: [{ label: "ريتم سريع وفايب خفيف", icon: "bolt" }, { label: "أعلى دقة 4K وصوت نقي", icon: "hd" }],
};

export const WORKS = {
  eyebrow: "معرض الأعمال", eyebrowIcon: "clap", title: "شغلي",
  filters: [{ id: "all", label: "الكل" }, { id: "reels", label: "ريلز" }, { id: "edit", label: "مونتاج" }, { id: "ugc", label: "إعلانات UGC" }, { id: "podcast", label: "بودكاست" }],
  initial: 4, more: "عرض المزيد من الأعمال",
  // cover: image path in /public (optional) · video: mp4 path to play inside the site (optional) · href: external link (optional)
  items: [
    { id: "w1", cat: "ugc", badge: "إعلان UGC", tone: "pink", title: "إعلان UGC", views: "850K", cover: "/images/works/ugc-1.webp", video: "/videos/ugc-1.mp4", href: "" },
    { id: "w2", cat: "reels", badge: "ريلز", tone: "gold", title: "صناعة ريلز", views: "1.2M", cover: "/images/works/reels-2.webp", video: "/videos/reels-2.mp4", href: "" },
    { id: "w3", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ١", views: "920K", cover: "/images/works/edit-1.webp", video: "/videos/edit-1.mp4", href: "" },
    { id: "w4", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ٢", views: "1.5M", cover: "/images/works/edit-2.webp", video: "/videos/edit-2.mp4", href: "" },
    { id: "w5", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ٣", views: "640K", cover: "/images/works/edit-3.webp", video: "/videos/edit-3.mp4", href: "" },
    { id: "w6", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ٤", views: "780K", cover: "/images/works/edit-4.webp", video: "/videos/edit-4.mp4", href: "" },
    { id: "w7", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ٥", views: "500K", cover: "/images/works/edit-5.webp", video: "/videos/edit-5.mp4", href: "" },
    { id: "w8", cat: "edit", badge: "مونتاج", tone: "gold", title: "مونتاج ٦", views: "430K", cover: "/images/works/edit-6.webp", video: "/videos/edit-6.mp4", href: "" },
  ],
  viewsWord: "مشاهدة",
};

export const SERVICES = {
  eyebrow: "باقات وحلول", eyebrowIcon: "videoplus", title: "اللي بعمله", sub: "كل حاجة محتاجها علشان محتواك يطلع بأعلى ستاندرد عالمي",
  items: [
    { icon: "editor", tone: "gold", title: "مونتاج الفيديوهات", text: "قص وتنظيم وصوت وترجمة لأي فيديو." },
    { icon: "reel", tone: "peach", title: "صناعة الريلز", text: "ريلز قصيرة مناسبة للمنصة اللي هتنزل عليها." },
    { icon: "scriptpen", tone: "gold", title: "كتابة السكريبت", text: "سكريبت جاهز قبل المونتاج." },
    { icon: "phone", tone: "pink", title: "إعلانات UGC", text: "فيديوهات بشكل طبيعي زي ما بيعملها الناس العاديين." },
    { icon: "micclip", tone: "solid", title: "مونتاج الريلز", text: "مونتاج الحلقات في الاستوديو." },
  ],
};

export const STEPS = {
  eyebrow: "خطوات بسيطة ونتايج مبهرة", eyebrowIcon: "route", title: "خطوات الشغل",
  items: [
    { n: "١", tone: "gold", text: "تحكيلي فكرتك وهدفك" }, { n: "٢", tone: "peach", text: "أكتب السكريبت" },
    { n: "٣", tone: "gold", text: "أمنتج الفيديو" }, { n: "٤", tone: "pink", text: "تراجع، أعدّل، وأسلّم" },
  ],
};

export const REVIEWS = {
  eyebrow: "ثقة ومصداقية", eyebrowIcon: "heart", title: "آراء العملاء", hint: "اسحب للمزيد من آراء العملاء",
  // sample chats — replace with real client messages
  items: [
    { name: "أحمد ممدوح", initial: "أ", status: "متصل الآن", in: "سلّمت الريلز في معادها وكان محتاج تعديل بسيط واحد بس.", inTime: "10:42 م", out: "الحمد لله يا فندم! فرحت جداً بالنتيجة وإن شاء الله اللي جاي أقوى كمان ❤️✨", outTime: "10:44 م", role: "مؤسس براند ملابس رجالي", project: "ريلز إنستغرام" },
    { name: "سارة علي", initial: "س", status: "متصلة الآن", in: "الإعلان طلع أحلى من اللي كنت متخيلاها، والمشاهدات عدّت التوقعات.", inTime: "3:15 م", out: "تسلمي يا فندم، ده بفضل فكرتك والبراند الجميل 🌷", outTime: "3:17 م", role: "مؤسسة براند مستحضرات تجميل", project: "إعلان UGC" },
    { name: "كريم حسن", initial: "ك", status: "متصل الآن", in: "مونتاج الحلقة نضيف جداً والصوت صافي. هكمل معاكي كل الحلقات.", inTime: "9:05 م", out: "ده شرف ليا، هبعتلك الحلقة الجاية بنفس الجودة 🎙️", outTime: "9:08 م", role: "صاحب بودكاست", project: "مونتاج بودكاست" },
  ],
};

export const CTA = {
  icon: "question", title: "عندك فكرة؟", text: "ابعتلي على واتساب وهرد عليك.",
  buttons: [
    { id: "whatsapp", label: "واتساب", icon: "chat" },
    { id: "instagram", label: "إنستجرام", icon: "camera", tone: "pink" },
    { id: "tiktok", label: "تيك توك", icon: "video", tone: "gold" },
  ],
};

export const FOOTER = { text: "مونتيرة وصانعة ريلز" };

export const DEFAULTS = { SITE, CONTACT_LINKS, SECTIONS, NAV, HERO, TILES, BRANDS, STATS, ABOUT, WORKS, SERVICES, STEPS, REVIEWS, CTA, FOOTER };
