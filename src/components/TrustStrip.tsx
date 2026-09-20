import { STATS } from "@/lib/site";

export function TrustStrip() {
  return (
    <section className="px-5">
      <div className="clay-sm mx-auto grid max-w-[560px] grid-cols-3 gap-2 bg-secondary p-3">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`text-center ${i === 1 ? "border-x border-border" : ""}`}
          >
            <p className="font-display text-lg font-extrabold text-brand-deep">
              {stat.value}
            </p>
            <p className="text-[10px] text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
