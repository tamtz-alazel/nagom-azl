import { STEPS } from "@/lib/site";

export function HowWeWork() {
  return (
    <section className="px-5 pt-10">
      <div className="mx-auto max-w-[560px]">
        <h2 className="font-display text-xl font-extrabold text-foreground">
          كيف نشتغل
        </h2>
        <p className="mt-1 text-[12px] text-muted-foreground">
          أربع خطوات واضحة، من المعاينة إلى الضمان.
        </p>

        <ol className="mt-4 space-y-3">
          {STEPS.map((step) => (
            <li key={step.n} className="clay-sm flex items-start gap-3 bg-card/75 p-3.5">
              <span className="font-display text-xl leading-none font-extrabold text-primary">
                {step.n}
              </span>
              <span className="flex-1">
                <span className="block font-display text-[14px] font-extrabold text-foreground">
                  {step.title}
                </span>
                <span className="mt-0.5 block text-[12px] leading-relaxed text-muted-foreground">
                  {step.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
