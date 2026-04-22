import { UserCheck, Sparkles, Target } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const items = [
  {
    icon: UserCheck,
    title: "Atendimento Personalizado",
    desc: "Cada aluno recebe um plano sob medida, acompanhado por profissionais que conhecem seu nome, sua rotina e seus objetivos.",
  },
  {
    icon: Sparkles,
    title: "Ambiente Exclusivo",
    desc: "Espaço amplo, equipamentos de ponta e turmas reduzidas — para você treinar com conforto, foco e segurança.",
  },
  {
    icon: Target,
    title: "Metodologia Eficiente",
    desc: "Treinos baseados em ciência, com avaliação contínua e progressão real para resultados sustentáveis.",
  },
];

export default function Diferenciais() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl mb-16">
          <p className="text-xs tracking-[0.3em] text-accent font-semibold mb-4">POR QUE MOVA</p>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance">
            Treino sério.<br />
            <span className="italic">Experiência única.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item, i) => {
            const cardRef = useReveal<HTMLDivElement>();
            return (
              <div
                key={item.title}
                ref={cardRef}
                className="reveal group bg-card border border-border rounded-2xl p-8 md:p-10 hover:border-accent/60 transition-all duration-300 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <item.icon size={26} />
                </div>
                <h3 className="font-display font-extrabold text-xl md:text-2xl mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                <div className="mt-6 h-px w-12 bg-foreground/20 group-hover:w-24 group-hover:bg-accent transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
