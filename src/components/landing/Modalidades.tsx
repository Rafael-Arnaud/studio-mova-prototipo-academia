import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const modalidades = [
  {
    title: "Musculação",
    desc: "Treinos guiados com equipamentos premium.",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Funcional",
    desc: "Movimento, força e condicionamento integrados.",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Personal Training",
    desc: "Atenção exclusiva, resultado acelerado.",
    img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Pilates",
    desc: "Postura, controle e consciência corporal.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Mobilidade",
    desc: "Amplitude, recuperação e performance.",
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Avaliação Física",
    desc: "Diagnóstico completo para evoluir com segurança.",
    img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Modalidades() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="modalidades" className="bg-ink text-primary-foreground py-24 md:py-32">
      <div className="container">
        <div ref={ref} className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.3em] text-accent font-semibold mb-4">MODALIDADES</p>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance">
              Encontre o treino<br />
              <span className="italic text-accent">que move você.</span>
            </h2>
          </div>
          <p className="text-primary-foreground/70 max-w-sm">
            Variedade de modalidades pensadas para todos os níveis e objetivos.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {modalidades.map((m, i) => {
            const cardRef = useReveal<HTMLAnchorElement>();
            return (
              <a
                key={m.title}
                ref={cardRef}
                href="#cta"
                className="reveal group relative aspect-[4/5] overflow-hidden rounded-2xl block"
                style={{ transitionDelay: `${(i % 3) * 80}ms` }}
              >
                <img
                  src={m.img}
                  alt={m.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                <div className="absolute inset-0 p-6 md:p-7 flex flex-col justify-end">
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl mb-2">
                    {m.title}
                  </h3>
                  <p className="text-primary-foreground/80 text-sm mb-4">{m.desc}</p>
                  <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Saiba mais <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
