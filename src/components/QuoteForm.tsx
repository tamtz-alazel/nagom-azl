import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BRAND, SERVICES, telHref, whatsappHref, type ServiceId } from "@/lib/site";
import { trackTikTokEvent } from "@/lib/tiktok-pixel";
import { trackGoogleTagEvent } from "@/lib/google-tag";
import { trackGoogleAnalyticsEvent } from "@/lib/google-analytics";

type FormState = { name: string; phone: string; service: ServiceId | ""; district: string; problem: string };
const EMPTY: FormState = { name: "", phone: "", service: "", district: "", problem: "" };
const inputClass = "mt-2 h-12 w-full border border-input bg-background px-4 text-sm text-foreground outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20";

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => { setForm((old) => ({ ...old, [key]: value })); setErrors((old) => ({ ...old, [key]: undefined })); };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "فضلاً اكتب الاسم";
    if (!/^05\d{8}$/.test(form.phone.replace(/\s/g, ""))) next.phone = "أدخل رقم جوال سعودي صحيح";
    if (!form.service) next.service = "اختر الخدمة المطلوبة";
    if (!form.district.trim()) next.district = "فضلاً اكتب الحي";
    if (Object.keys(next).length) { setErrors(next); return; }
    const service = SERVICES.find((item) => item.id === form.service)?.title;
    const message = [`طلب خدمة جديد — ${BRAND.name}`, `الاسم: ${form.name}`, `الجوال: ${form.phone}`, `الخدمة: ${service}`, `الحي: ${form.district}`, form.problem ? `وصف المشكلة: ${form.problem}` : null].filter(Boolean).join("\n");
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
    trackTikTokEvent("ClickButton");
    trackGoogleTagEvent("ClickButton");
    void trackGoogleAnalyticsEvent("click_whatsapp");
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-primary py-20 text-primary-foreground lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <span className="text-sm font-extrabold text-accent">اتصل بنا</span>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">اطلب خدمتك الآن</h2>
          <p className="mt-5 max-w-xl leading-8 text-primary-foreground/75">شاركنا بياناتك وسيتم فتح واتساب برسالة جاهزة. يمكنك مراجعتها وإرسالها مباشرة إلى فريق نجوم المملكة.</p>
          <div className="mt-8 space-y-4 border-t border-primary-foreground/15 pt-7">
            <p className="font-bold">{BRAND.name}</p>
            <a href={telHref} dir="ltr" className="flex w-fit items-center gap-3 text-xl font-extrabold"><Phone className="size-5 text-accent" /> {BRAND.phoneDisplay}</a>
            <p>{BRAND.city}، {BRAND.country}</p>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-5 bg-card p-6 text-card-foreground shadow-2xl sm:p-8 md:grid-cols-2">
          <Field label="الاسم" error={errors.name}><input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} placeholder="الاسم الكريم" /></Field>
          <Field label="رقم الجوال" error={errors.phone}><input value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass} placeholder="05xxxxxxxx" dir="ltr" inputMode="tel" /></Field>
          <Field label="الخدمة المطلوبة" error={errors.service}><select value={form.service} onChange={(e) => set("service", e.target.value as ServiceId)} className={inputClass}><option value="">اختر الخدمة</option>{SERVICES.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></Field>
          <Field label="الحي" error={errors.district}><input value={form.district} onChange={(e) => set("district", e.target.value)} className={inputClass} placeholder="مثال: النرجس" /></Field>
          <div className="md:col-span-2"><Field label="وصف مختصر للمشكلة" error={undefined}><textarea value={form.problem} onChange={(e) => set("problem", e.target.value)} className={`${inputClass} h-28 resize-none py-3`} placeholder="اكتب تفاصيل تساعدنا على خدمتك بشكل أفضل" /></Field></div>
          <Button type="submit" className="h-14 bg-whatsapp text-base font-extrabold text-whatsapp-foreground hover:bg-whatsapp/90 md:col-span-2"><MessageCircle className="size-5" /> إرسال الطلب عبر واتساب</Button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error: string | undefined; children: React.ReactNode }) {
  return <label className="block text-sm font-bold">{label}{children}{error && <span className="mt-1 block text-xs text-destructive">{error}</span>}</label>;
}