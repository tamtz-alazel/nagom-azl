import { ClipboardCheck, MapPinned, PhoneCall } from "lucide-react";

const steps = [
  { icon: PhoneCall, n: "01", title: "تواصل معنا", text: "اتصل بنا أو أرسل طلبك عبر واتساب." },
  { icon: MapPinned, n: "02", title: "حدد الخدمة وموقعك", text: "أخبرنا بالخدمة المطلوبة والحي داخل الرياض." },
  { icon: ClipboardCheck, n: "03", title: "ننسق موعد الخدمة", text: "يتواصل معك الفريق لتأكيد التفاصيل والموعد." },
];

export function HowWeWork() {
  return <section className="bg-secondary py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mx-auto max-w-2xl text-center"><span className="text-sm font-extrabold text-accent-strong">خطوات طلب الخدمة</span><h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">ثلاث خطوات ونصل إليك</h2></div><ol className="mt-12 grid gap-5 md:grid-cols-3">{steps.map(({ icon: Icon, n, title, text }) => <li key={n} className="relative border border-border bg-card p-7"><span className="absolute top-5 left-5 font-display text-4xl font-black text-muted">{n}</span><span className="grid size-14 place-items-center bg-primary text-primary-foreground"><Icon className="size-7" /></span><h3 className="mt-6 text-xl font-extrabold">{title}</h3><p className="mt-2 leading-7 text-muted-foreground">{text}</p></li>)}</ol></div></section>;
}