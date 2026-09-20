import heroTank from "@/assets/hero-tank.jpg";
import { BRAND } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative px-5 pt-5 pb-4">
      <div className="relative isolate mx-auto max-w-[560px]">
        <div
          aria-hidden
          className="absolute -top-6 -left-8 size-28 rounded-full bg-foam/70 blur-md -z-10"
        />
        <div
          aria-hidden
          className="absolute top-10 -right-10 size-32 rounded-full bg-accent/25 blur-md -z-10"
        />

        <div className="flex items-center justify-between gap-3">
          <div className="clay-sm flex items-center gap-2.5 bg-background px-3 py-2">
            <span className="clay grid size-10 place-items-center rounded-2xl bg-primary font-display text-lg font-extrabold text-primary-foreground">
              {BRAND.initial}
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-extrabold text-foreground">
                {BRAND.name}
              </span>
              <span className="block text-[10px] text-muted-foreground">
                {BRAND.tagline}
              </span>
            </span>
          </div>
          <span className="clay-sm bg-primary/10 px-3 py-2 text-[11px] font-bold text-brand-deep">
            {BRAND.hours}
          </span>
        </div>

        <div className="clay mt-5 bg-card/70 p-5">
          <span className="clay-sm inline-flex items-center gap-1.5 bg-accent px-3 py-1 text-[11px] font-bold text-accent-foreground">
            <span className="grid size-4 place-items-center rounded-full bg-coral text-[9px] text-primary-foreground">
              ★
            </span>
            خدمة سريعة في {BRAND.city}
          </span>
          <h1 className="mt-3 font-display text-[26px] leading-[1.25] font-extrabold text-foreground sm:text-[32px]">
            نكشف التسربات خلال <span className="text-primary">ساعتين</span>
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground sm:text-[15px]">
            فريق مهني يكشف التسربات، ينظّف ويعزل خزانات المياه، ويحمي أسطحك
            ومسابحك من الرطوبة والتصدّع.
          </p>
        </div>

        <div className="clay mt-4 overflow-hidden bg-foam">
          <img
            src={heroTank}
            alt="خزان مياه نظيف مع عدسة مكبّرة توضح طريقة الكشف عن التسربات"
            width={1024}
            height={768}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
