import { useState } from "react";
import { z } from "zod";
import {
  BRAND,
  CITIES,
  CONTACT,
  SERVICES,
  TIMES,
  telHref,
  whatsappHref,
  type Service,
} from "@/lib/site";

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function toLatinDigits(value: string) {
  return value
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)));
}

const schema = z.object({
  name: z.string().trim().min(3, "اكتب اسمك الكامل"),
  phone: z
    .string()
    .transform((v) => toLatinDigits(v).replace(/[\s()-]/g, ""))
    .refine((v) => /^05\d{8}$/.test(v), "رقم جوال سعودي غير صحيح، مثال 0512345678"),
  city: z.string().min(2, "اختر المدينة"),
  service: z.enum(["leaks", "tank", "insulation"], {
    message: "اختر الخدمة المطلوبة",
  }),
  time: z.string().min(1, "اختر الوقت المفضل للمعاينة"),
  notes: z.string().trim().max(300).optional(),
});

type FormState = {
  name: string;
  phone: string;
  city: string;
  service: Service["id"] | "";
  time: string;
  notes: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  city: CITIES[0] ?? "الرياض",
  service: "",
  time: TIMES[0] ?? "أقرب وقت ممكن",
  notes: "",
};

const inputClass =
  "mt-1.5 w-full rounded-[22px] bg-background px-4 py-3 text-[14px] text-foreground outline-none ring-1 ring-input focus:ring-2 focus:ring-primary";

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [ticket, setTicket] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = schema.safeParse(form);

    if (!parsed.success) {
      const next: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    const data = parsed.data;
    const service = SERVICES.find((s) => s.id === data.service);
    const message = [
      `طلب خدمة — ${BRAND.name}`,
      `الاسم: ${data.name}`,
      `الجوال: ${data.phone}`,
      `المدينة: ${data.city}`,
      `الخدمة: ${service?.title ?? data.service}`,
      `الوقت المفضل: ${data.time}`,
      data.notes ? `ملاحظات: ${data.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setLastMessage(message);
    setTicket(`#${Math.floor(1000 + Math.random() * 9000)}`);
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
  };

  if (ticket && lastMessage) {
    return (
      <section id="quote" className="scroll-mt-6 px-5 pt-10">
        <div className="mx-auto max-w-[560px]">
          <div className="clay bg-card/80 p-5">
            <span className="clay-sm inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-xl text-primary-foreground">
              ✓
            </span>
            <h2 className="mt-4 font-display text-xl font-extrabold text-foreground">
              تذكرة الطلب جاهزة {ticket}
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              فتحنا لك واتساب برسالة جاهزة فيها تفاصيل طلبك. أرسلها وسيصلك رد
              خلال ساعة عمل. لو ما انفتح واتساب، استخدم الأزرار تحت.
            </p>

            <div className="mt-4 rounded-[22px] bg-secondary/70 p-4 text-[13px] leading-relaxed text-foreground">
              {lastMessage.split("\n").map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href={whatsappHref(lastMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-sm clay-press bg-whatsapp py-4 text-center font-display text-sm font-extrabold text-foreground"
              >
                إعادة فتح واتساب
              </a>
              <button
                type="button"
                onClick={() => {
                  setTicket(null);
                  setLastMessage(null);
                  setForm(EMPTY);
                }}
                className="clay-sm clay-press bg-secondary py-4 text-center font-display text-sm font-extrabold text-secondary-foreground"
              >
                طلب جديد
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="scroll-mt-6 px-5 pt-10">
      <div className="mx-auto max-w-[560px]">
        <div className="clay overflow-hidden bg-card/80">
          <div className="flex items-center justify-between bg-primary px-5 py-4 text-primary-foreground">
            <div>
              <p className="text-[10px] tracking-widest text-primary-foreground/70">
                {BRAND.name} · تذاكر الصيانة
              </p>
              <p className="mt-1 font-display text-lg leading-none font-extrabold">
                طلب عرض سعر
              </p>
            </div>
            <span className="font-display text-xl font-extrabold text-primary-foreground/40">
              #
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-5">
            <label className="block">
              <span className="text-[11px] font-bold text-muted-foreground">
                الاسم الكامل
              </span>
              <input
                type="text"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="مثال: عبدالله المطيري"
                className={inputClass}
              />
              {errors.name && (
                <span className="mt-1 block text-[11px] font-bold text-destructive">
                  {errors.name}
                </span>
              )}
            </label>

            <label className="block">
              <span className="text-[11px] font-bold text-muted-foreground">
                رقم الجوال
              </span>
              <input
                type="tel"
                inputMode="tel"
                dir="ltr"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="05XXXXXXXX"
                className={`${inputClass} text-right`}
              />
              {errors.phone && (
                <span className="mt-1 block text-[11px] font-bold text-destructive">
                  {errors.phone}
                </span>
              )}
            </label>

            <label className="block">
              <span className="text-[11px] font-bold text-muted-foreground">
                المدينة
              </span>
              <select
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                className={inputClass}
              >
                {CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="text-[11px] font-bold text-muted-foreground">
                الخدمة المطلوبة
              </span>
              <div className="mt-1.5 grid gap-2">
                {SERVICES.map((service) => {
                  const on = form.service === service.id;
                  return (
                    <label
                      key={service.id}
                      className={`clay-xs clay-press flex cursor-pointer items-center gap-3 p-3 text-[13px] font-bold transition-colors ${
                        on
                          ? "bg-primary/12 text-foreground ring-1 ring-primary"
                          : "bg-background text-muted-foreground ring-1 ring-input"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={service.id}
                        checked={on}
                        onChange={() => set("service", service.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden
                        className={`grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${
                          on
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      {service.title}
                    </label>
                  );
                })}
              </div>
              {errors.service && (
                <span className="mt-1 block text-[11px] font-bold text-destructive">
                  {errors.service}
                </span>
              )}
            </div>

            <label className="block">
              <span className="text-[11px] font-bold text-muted-foreground">
                الوقت المفضل للمعاينة
              </span>
              <select
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
                className={inputClass}
              >
                {TIMES.map((time) => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-[11px] font-bold text-muted-foreground">
                ملاحظات (اختياري)
              </span>
              <textarea
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
                rows={3}
                placeholder="مثال: الرطوبة في سقف الدور الثاني، والفاتورة زادت هذا الشهر."
                className={`${inputClass} resize-none`}
              />
            </label>

            <button
              type="submit"
              className="clay-sm clay-press w-full bg-primary py-4 font-display text-base font-extrabold text-primary-foreground"
            >
              أرسل الطلب
            </button>

            <p className="text-center text-[11px] text-muted-foreground">
              نرد على الجوال وواتساب خلال ساعة عمل ·{" "}
              <a href={telHref} className="font-bold text-brand-deep">
                {CONTACT.phoneDisplay}
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
