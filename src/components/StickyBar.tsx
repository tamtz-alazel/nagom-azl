import { MessageCircle, Phone } from "lucide-react";
import { BRAND, telHref, whatsappHref } from "@/lib/site";

export function StickyBar() {
  return <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-2 backdrop-blur-md md:hidden"><div className="mx-auto grid max-w-md grid-cols-2 gap-2"><a href={telHref} className="flex h-12 items-center justify-center gap-2 bg-primary text-sm font-extrabold text-primary-foreground"><Phone className="size-5" /> اتصال</a><a href={whatsappHref(`مرحبًا ${BRAND.name}، أريد طلب خدمة`)} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 bg-whatsapp text-sm font-extrabold text-whatsapp-foreground"><MessageCircle className="size-5" /> واتساب</a></div></div>;
}