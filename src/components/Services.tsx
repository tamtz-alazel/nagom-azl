import { Bug, Droplets, MessageCircle, PaintBucket, ShieldCheck, ShowerHead, Waves } from "lucide-react";
import leaksImage from "@/assets/service-leaks.jpg";
import roofImage from "@/assets/service-roof.jpg";
import tankImage from "@/assets/service-tank.jpg";
import cleaningImage from "@/assets/service-cleaning.jpg";
import pestImage from "@/assets/service-pest.jpg";
import drainImage from "@/assets/service-drain.jpg";
import { Button } from "@/components/ui/button";
import { SERVICES, whatsappHref } from "@/lib/site";

const images = { leaks: leaksImage, roof: roofImage, tank: tankImage, cleaning: cleaningImage, pest: pestImage, drain: drainImage };
const icons = { leaks: Droplets, roof: PaintBucket, tank: ShieldCheck, cleaning: ShowerHead, pest: Bug, drain: Waves };

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="خدماتنا" title="خبرة واحدة لكل احتياجات منزلك" text="حلول عملية ومنظمة، تنفذها فرق متخصصة باستخدام المعدات المناسبة لكل خدمة." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = icons[service.image];
            return (
              <article key={service.id} className="service-card group overflow-hidden border border-border bg-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={images[service.image]} alt={service.title} width={960} height={688} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  <span className="absolute top-4 right-4 grid size-12 place-items-center bg-primary text-primary-foreground shadow-lg"><Icon className="size-6" /></span>
                  <span className="absolute bottom-3 left-4 font-display text-3xl font-black text-primary-foreground/75">٠{index + 1}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-extrabold text-foreground">{service.title}</h3>
                  <p className="mt-3 min-h-14 text-sm leading-7 text-muted-foreground">{service.description}</p>
                  <Button asChild className="mt-5 h-11 w-full font-bold">
                    <a href={whatsappHref(`مرحبًا، أريد طلب خدمة: ${service.title}`)} target="_blank" rel="noopener noreferrer"><MessageCircle /> اطلب الخدمة</a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mx-auto max-w-2xl text-center"><span className="text-sm font-extrabold text-accent-strong">{eyebrow}</span><h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">{title}</h2><p className="mt-4 leading-8 text-muted-foreground">{text}</p></div>;
}