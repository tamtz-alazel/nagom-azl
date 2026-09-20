import { BRAND, CONTACT, telHref, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  const rows = [
    {
      label: "الجوال",
      value: CONTACT.phoneDisplay,
      href: telHref,
    },
    {
      label: "واتساب",
      value: CONTACT.phoneDisplay,
      href: whatsappHref("أريد خدمة صيانة مياه"),
    },
    { label: "البريد", value: CONTACT.email },
    { label: "العنوان", value: CONTACT.address },
  ];

  return (
    <footer className="px-5 pt-12 pb-28">
      <div className="mx-auto max-w-[560px]">
        <div className="flex items-center gap-2.5">
          <span className="clay grid size-10 place-items-center rounded-2xl bg-primary font-display text-lg font-extrabold text-primary-foreground">
            {BRAND.initial}
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-extrabold text-foreground">
              {BRAND.name}
            </span>
            <span className="block text-[10px] text-muted-foreground">
              {BRAND.tagline}
            </span>
          </span>
        </div>

        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          صيانة مياه فيلل وشقق {BRAND.city}: كشف تسربات، تنظيف وعزل خزانات
          المياه، وعزل الأسطح والمسابح بفريق مرخّص وضمان مكتوب.
        </p>

        <div className="clay-sm mt-6 divide-y divide-border bg-card/75">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 px-4 py-3.5 text-[13px]"
            >
              <span className="text-muted-foreground">{row.label}</span>
              {row.href ? (
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="font-display font-extrabold text-brand-deep"
                >
                  {row.value}
                </a>
              ) : (
                <span className="font-display font-extrabold text-foreground">
                  {row.value}
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          © ٢٠٢٦ {BRAND.name} — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
