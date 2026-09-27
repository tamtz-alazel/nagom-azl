import { Clock3, MapPin, ShieldCheck, Smile, Wrench } from "lucide-react";

const items = [
  { icon: Wrench, title: "فريق عمل متخصص", text: "خبرة عملية في خدمات المنازل والمنشآت." },
  { icon: ShieldCheck, title: "معدات وأجهزة حديثة", text: "حلول دقيقة مناسبة لطبيعة كل مهمة." },
  { icon: Clock3, title: "سرعة الاستجابة", text: "تنسيق سريع ومباشر مع العميل." },
  { icon: MapPin, title: "جميع أنحاء الرياض", text: "نصل إلى مختلف أحياء المدينة." },
  { icon: Smile, title: "الجودة ورضا العملاء", text: "عناية بالتفاصيل من البداية حتى الإنجاز." },
];

export function TrustStrip() {
  return <section id="advantages" className="scroll-mt-20 bg-primary py-20 text-primary-foreground lg:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="max-w-2xl"><span className="text-sm font-extrabold text-accent">لماذا تختارنا؟</span><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">خدمة منظمة تهتم بالتفاصيل</h2><p className="mt-4 leading-8 text-primary-foreground/70">نعمل باحترافية ونختار الأدوات المناسبة حتى تحصل على تجربة واضحة ومريحة.</p></div><div className="mt-12 grid gap-px overflow-hidden border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-5">{items.map(({ icon: Icon, title, text }) => <div key={title} className="bg-primary p-6"><Icon className="size-8 text-accent" /><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-2 text-sm leading-7 text-primary-foreground/65">{text}</p></div>)}</div></div></section>;
}