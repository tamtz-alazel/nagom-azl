import { ArrowLeft, CheckCircle2, MapPin, MessageCircle, Phone } from "lucide-react";
import heroImage from "@/assets/nujoum-hero.jpg";
import { Button } from "@/components/ui/button";
import { BRAND, telHref, whatsappHref } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[720px] scroll-mt-20 overflow-hidden bg-primary pt-24 text-primary-foreground lg:min-h-[780px]">
      <img src={heroImage} alt="فريق نجوم المملكة مع معدات الصيانة الحديثة في الرياض" width={1600} height={1104} loading="eager" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[38%_center] lg:object-center" />
      <div className="hero-overlay absolute inset-0" />
      <div className="relative mx-auto flex min-h-[630px] max-w-7xl items-end px-5 pb-14 sm:px-8 lg:min-h-[690px] lg:items-center lg:pb-0">
        <div className="max-w-3xl reveal">
          <div className="mb-5 inline-flex items-center gap-2 border border-primary-foreground/25 bg-primary/70 px-4 py-2 text-sm font-bold backdrop-blur-md">
            <MapPin className="size-4 text-accent" />
            نخدم جميع أحياء مدينة الرياض
          </div>
          <h1 className="max-w-3xl text-4xl leading-[1.35] font-extrabold sm:text-5xl lg:text-6xl">
            نجوم المملكة.. حلول متكاملة للنظافة والعزل والصيانة بالرياض
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-primary-foreground/85 sm:text-lg">
            نقدم خدمات كشف تسربات المياه والعزل وتنظيف الخزانات ومكافحة الحشرات وتسليك المجاري، بأحدث المعدات وعلى أيدي فنيين متخصصين.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-14 bg-background px-7 text-base font-extrabold text-primary hover:bg-background/90">
              <a href={telHref}><Phone className="size-5" /> اتصل الآن</a>
            </Button>
            <Button asChild size="lg" className="h-14 bg-whatsapp px-7 text-base font-extrabold text-whatsapp-foreground hover:bg-whatsapp/90">
              <a href={whatsappHref(`مرحبًا ${BRAND.name}، أريد طلب خدمة`)} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5" /> اطلب الخدمة عبر واتساب</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-primary-foreground/85">
            {['فنيون متخصصون', 'أجهزة حديثة', 'استجابة سريعة'].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle2 className="size-5 text-accent" />{item}</span>)}
          </div>
          <a href="#services" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary-foreground/75 transition-colors hover:text-primary-foreground">استكشف خدماتنا <ArrowLeft className="size-4" /></a>
        </div>
      </div>
    </section>
  );
}