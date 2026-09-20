import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Services } from "@/components/Services";
import { HowWeWork } from "@/components/HowWeWork";
import { Signs } from "@/components/Signs";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyBar } from "@/components/StickyBar";
import { BRAND, CONTACT, telHref, whatsappHref } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `كشف تسربات وتنظيف وعزل خزانات المياه في ${BRAND.city} — ${BRAND.name}`,
      },
      {
        name: "description",
        content:
          "كشف تسربات بدون تكسير، تنظيف وتعقيم وعزل خزانات المياه، وعزل الأسطح والمسابح. وصول خلال ساعتين وضمان مكتوب في الرياض.",
      },
      { property: "og:title", content: `${BRAND.name} — صيانة المياه في ${BRAND.city}` },
      {
        property: "og:description",
        content:
          "كشف تسربات، تنظيف وعزل الخزانات، وعزل الأسطح والمسابح. فريق مرخّص وضمان مكتوب.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: `${BRAND.name} — صيانة المياه في ${BRAND.city}` },
      {
        name: "twitter:description",
        content:
          "كشف تسربات بدون تكسير، تنظيف وعزل الخزانات، وعزل الأسطح والمسابح.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <TrustStrip />
      <Services />
      <HowWeWork />
      <Signs />
      <QuoteForm />

      <section className="px-5 pt-10">
        <div className="mx-auto max-w-[560px]">
          <div className="clay bg-primary p-5 text-primary-foreground">
            <h2 className="font-display text-xl font-extrabold">
              جاهزين نبدأ اليوم؟
            </h2>
            <p className="mt-1 text-[12px] text-primary-foreground/80">
              احجز موعد فني خلال دقائق — استجابة سريعة على مدار الساعة.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={telHref}
                className="clay-sm clay-press grid place-items-center bg-background py-4 text-center"
              >
                <span className="font-display text-sm font-extrabold text-brand-deep">
                  اتصل الآن
                </span>
              </a>
              <a
                href={whatsappHref("أريد حجز موعد فني")}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-sm clay-press grid place-items-center bg-accent py-4 text-center"
              >
                <span className="font-display text-sm font-extrabold text-accent-foreground">
                  واتساب
                </span>
              </a>
            </div>
            <p className="mt-3 text-center text-[11px] text-primary-foreground/70">
              {CONTACT.phoneDisplay} · {BRAND.hours}
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
      <StickyBar />
    </main>
  );
}
