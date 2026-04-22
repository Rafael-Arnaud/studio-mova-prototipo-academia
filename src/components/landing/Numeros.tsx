import { useCountUp } from "@/hooks/useCountUp";

function Stat({ value, suffix, label, accent }: { value: number; suffix?: string; label: string; accent?: boolean }) {
  const { ref, value: v } = useCountUp<HTMLParagraphElement>(value);
  return (
    <div className="text-center md:text-left">
      <p
        ref={ref}
        className={`font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tight ${
          accent ? "text-accent" : "text-primary-foreground"
        }`}
      >
        {v}
        {suffix}
      </p>
      <p className="mt-3 text-xs md:text-sm uppercase tracking-[0.2em] text-primary-foreground/60">
        {label}
      </p>
    </div>
  );
}

export default function Numeros() {
  return (
    <section className="bg-ink text-primary-foreground py-20 md:py-28 border-y border-primary-foreground/10">
      <div className="container grid grid-cols-2 md:grid-cols-4 gap-10">
        <Stat value={500} suffix="+" label="Alunos satisfeitos" accent />
        <Stat value={8} label="Anos de experiência" />
        <Stat value={15} suffix="+" label="Profissionais" />
        <Stat value={98} suffix="%" label="Satisfação" accent />
      </div>
    </section>
  );
}
