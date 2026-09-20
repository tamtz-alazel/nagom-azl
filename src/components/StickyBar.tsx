import { telHref, whatsappHref } from "@/lib/site";

export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 pt-2">
      <div className="mx-auto flex max-w-[560px] items-center gap-2">
        <a
          href={telHref}
          className="clay-sm clay-press flex flex-1 items-center justify-center gap-2 bg-primary py-4"
        >
          <span aria-hidden className="text-base leading-none">
            📞
          </span>
          <span className="font-display text-sm font-extrabold text-primary-foreground">
            اتصل الآن
          </span>
        </a>
        <a
          href={whatsappHref("أريد خدمة صيانة مياه")}
          target="_blank"
          rel="noopener noreferrer"
          className="clay-sm clay-press flex flex-1 items-center justify-center gap-2 bg-whatsapp py-4"
        >
          <span aria-hidden className="text-base leading-none">
            💬
          </span>
          <span className="font-display text-sm font-extrabold text-foreground">
            واتساب
          </span>
        </a>
      </div>
    </div>
  );
}
