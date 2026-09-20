import { useState } from "react";
import { SIGNS } from "@/lib/site";

export function Signs() {
  const [picked, setPicked] = useState<string[]>([]);
  const risky = picked.length >= 2;

  const toggle = (id: string) =>
    setPicked((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );

  return (
    <section className="px-5 pt-10">
      <div className="mx-auto max-w-[560px]">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-xl font-extrabold text-foreground">
            هل فيك تسرّب؟
          </h2>
          <span className="text-[11px] text-muted-foreground">
            {picked.length} / {SIGNS.length}
          </span>
        </div>
        <p className="mt-1 text-[12px] text-muted-foreground">
          علّم ما ينطبق على منزلك — علامتان أو أكثر تستحق كشفًا اليوم.
        </p>

        <ul className="mt-4 space-y-2.5">
          {SIGNS.map((sign) => {
            const on = picked.includes(sign.id);
            return (
              <li key={sign.id}>
                <button
                  type="button"
                  onClick={() => toggle(sign.id)}
                  aria-pressed={on}
                  className={`clay-sm clay-press flex w-full items-center gap-3 p-3.5 text-right text-[13px] font-medium transition-colors ${
                    on ? "bg-primary/12 text-foreground" : "bg-card/75 text-foreground"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-extrabold transition-colors ${
                      on
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  {sign.text}
                </button>
              </li>
            );
          })}
        </ul>

        <div
          className={`clay-sm mt-4 p-4 transition-colors ${
            risky ? "bg-coral/20" : "bg-secondary/70"
          }`}
        >
          <p className="text-[13px] leading-relaxed text-foreground">
            {risky
              ? "العلامات عندك تكفي لإهدار ماء حقيقي. لا تؤجّل — اطلب كشفًا الآن."
              : "ما لم تعلّم علامتين؟ راقب قراءة العداد شهريًا، واطلب الكشف عند أول تغيير."}
          </p>
          <a
            href="#quote"
            className={`clay-xs clay-press mt-3 inline-block px-4 py-2.5 text-[13px] font-extrabold ${
              risky
                ? "bg-coral text-primary-foreground"
                : "bg-background text-brand-deep"
            }`}
          >
            {risky ? "احجز كشف اليوم" : "اطلب معاينة"}
          </a>
        </div>
      </div>
    </section>
  );
}
