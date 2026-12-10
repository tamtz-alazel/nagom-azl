import { MessageCircle, Phone, Star } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES, telHref, whatsappHref } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-foreground pb-8 pt-16 text-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center bg-accent text-primary"><Star className="size-6 fill-current" /></span>
            <span className="font-display text-xl font-extrabold">{BRAND.name}</span>
          </div>
          <p className="mt-5 text-sm leading-7 text-background/65">حلول متكاملة للصيانة والعزل والنظافة ومكافحة الحشرات في مدينة الرياض.</p>
        </div>
        <div>
          <h3 className="font-extrabold">روابط سريعة</h3>
          <ul className="mt-4 space-y-3 text-sm text-background/65">
            {NAV_LINKS.map((link) => <li key={link.href}><a href={link.href} className="hover:text-background">{link.label}</a></li>)}
            <li><a href="#privacy" className="hover:text-background">سياسة الخصوصية</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold">خدماتنا</h3>
          <ul className="mt-4 space-y-3 text-sm text-background/65">
            {SERVICES.slice(0, 5).map((service) => <li key={service.id}><a href={whatsappHref(`أريد طلب خدمة: ${service.title}`)} target="_blank" rel="noopener noreferrer" className="hover:text-background">{service.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold">تواصل معنا</h3>
          <div className="mt-4 space-y-4 text-sm">
            <a href={telHref} dir="ltr" className="flex items-center gap-2 text-background/80"><Phone className="size-4 text-accent" />{BRAND.phoneDisplay}</a>
            <a href={whatsappHref("مرحبًا، أريد الاستفسار عن خدماتكم")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-background/80"><MessageCircle className="size-4 text-whatsapp" />واتساب مباشر</a>
            <p className="text-background/65">{BRAND.city}، {BRAND.country}</p>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-background/10 px-5 pt-6 text-center text-xs text-background/45 sm:px-8">© ٢٠٢٦ {BRAND.name}. جميع الحقوق محفوظة.</div>
    </footer>
  );
}
