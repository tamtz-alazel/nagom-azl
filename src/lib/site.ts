export const BRAND = {
  name: "نجوم المملكة",
  city: "الرياض",
  country: "المملكة العربية السعودية",
  phoneDisplay: "0532336991",
  phoneE164: "+966532336991",
  whatsapp: "966532336991",
};

export const NAV_LINKS = [
  { label: "الرئيسية", href: "#home" },
  { label: "خدماتنا", href: "#services" },
  { label: "من نحن", href: "#about" },
  { label: "مميزاتنا", href: "#advantages" },
  { label: "اتصل بنا", href: "#contact" },
];

export type ServiceId =
  | "leaks"
  | "roof"
  | "tank-insulation"
  | "tank-cleaning"
  | "pest"
  | "drain";

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  image: "leaks" | "roof" | "tank" | "cleaning" | "pest" | "drain";
};

export const SERVICES: Service[] = [
  {
    id: "leaks",
    title: "كشف تسربات المياه إلكترونيًا",
    description: "اكتشاف دقيق للتسربات بأجهزة حديثة دون تكسير غير ضروري.",
    image: "leaks",
  },
  {
    id: "roof",
    title: "عزل الأسطح",
    description: "حلول العزل المائي والحراري لحماية المباني من الرطوبة والحرارة.",
    image: "roof",
  },
  {
    id: "tank-insulation",
    title: "عزل الخزانات",
    description: "حماية الخزانات من التسربات والمحافظة على سلامتها وجودة المياه.",
    image: "tank",
  },
  {
    id: "tank-cleaning",
    title: "تنظيف وتعقيم الخزانات",
    description: "تنظيف شامل وإزالة الرواسب وتعقيم الخزانات بعناية.",
    image: "cleaning",
  },
  {
    id: "pest",
    title: "مكافحة الحشرات",
    description: "رش ومكافحة الحشرات بطرق مناسبة للمنازل والمنشآت.",
    image: "pest",
  },
  {
    id: "drain",
    title: "تسليك المجاري",
    description: "معالجة الانسدادات وتنظيف خطوط الصرف بمعدات متخصصة.",
    image: "drain",
  },
];

export const telHref = `tel:${BRAND.phoneE164}`;

export function whatsappHref(message: string) {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}