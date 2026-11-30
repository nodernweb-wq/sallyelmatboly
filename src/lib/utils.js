import { CONTACT_LINKS as C } from "@/data/site";

export const wa = (text = C.whatsappText) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
export const link = (id) => (id === "whatsapp" ? wa() : C[id] || "#");
