import { useState } from "react";
import { SERVICES, type Service } from "@/lib/site";

const toneStyles: Record<Service["tone"], string> = {
  brand: "bg-primary text-primary-foreground",
  accent: "bg-accent text-accent-foreground",
  coral: "bg-coral text-primary-foreground",
};

export function Services() {
  const [openId, setOpenId] = useState<Service["id"] | null>("leaks");

  return (
    <section className="px-5 pt-6">
      <div className="mx-auto max-w-[560px]">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-xl font-extrabold text-foreground">
            خدماتنا
          </h2>
          <span className="text-[11px] text-muted-foreground">3 خدمات رئيسية</span>
        </div>

        <div className="mt-3 space-y-3">
          {SERVICES.map((service) => {
            const open = openId === service.id;
            return (
              <article key={service.id} className="clay bg-card/75 p-3">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : service.id)}
                  aria-expanded={open}
                  aria-controls={`service-${service.id}`}
                  className="clay-press flex w-full items-center gap-3 text-right"
                >
                  <span
                    className={`clay-sm grid size-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-extrabold ${toneStyles[service.tone]}`}
                  >
                    {service.index}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-[15px] font-extrabold text-foreground">
                      {service.title}
                    </span>
                    <span className="mt-0.5 block text-[12px] leading-relaxed text-muted-foreground">
                      {service.summary}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`shrink-0 font-display text-lg text-brand-deep transition-transform duration-300 ${open ? "-rotate-90" : ""}`}
                  >
                    ‹
                  </span>
                </button>

                {open && (
                  <div
                    id={`service-${service.id}`}
                    className="reveal mt-3 rounded-[22px] bg-secondary/70 p-4"
                  >
                    <span className="clay-sm inline-block bg-background px-3 py-1 text-[11px] font-bold text-brand-deep">
                      {service.badge}
                    </span>

                    <p className="mt-3 text-[11px] font-bold tracking-wide text-muted-foreground">
                      ما يشمله العمل
                    </p>
                    <ul className="mt-2 space-y-2">
                      {service.includes.map((item, i) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 font-display text-[10px] font-extrabold text-brand-deep">
                            {i + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 rounded-[18px] bg-background/70 p-3">
                      <p className="text-[11px] font-bold text-brand-deep">
                        لمن هذه الخدمة؟
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {service.forWhom}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <span className="text-[12px] font-bold text-foreground">
                        {service.from}
                      </span>
                      <a
                        href="#quote"
                        className="clay-sm clay-press bg-primary px-4 py-2.5 text-[13px] font-extrabold text-primary-foreground"
                      >
                        اطلب هذه الخدمة
                      </a>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
