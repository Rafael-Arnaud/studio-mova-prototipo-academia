import { useReveal } from "@/hooks/useReveal";

export default function Sobre() {
  const left = useReveal<HTMLDivElement>();
  const right = useReveal<HTMLDivElement>();

  return (
    <section id="sobre" className="bg-background py-24 md:py-32">
      <div className="container grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div ref={left} className="reveal">
          <p className="text-xs tracking-[0.3em] text-accent font-semibold mb-4">SOBRE O STUDIO</p>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance mb-6">
            Mais que uma academia.<br />
            <span className="italic">Uma comunidade.</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed mb-5">
            O Studio Mova nasceu para reinventar a forma como você se relaciona com o
            movimento. Em um ambiente acolhedor, moderno e arquitetonicamente pensado
            para você render mais, cada detalhe importa.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            Nossa equipe de especialistas combina ciência, escuta e técnica para
            entregar uma experiência premium — onde você se sente em casa, mas evolui
            como atleta.
          </p>

          <div className="grid grid-cols-3 gap-6 border-t border-border pt-8">
            <div>
              <p className="font-display font-black text-3xl md:text-4xl">8+</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Anos de história</p>
            </div>
            <div>
              <p className="font-display font-black text-3xl md:text-4xl">15+</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Profissionais</p>
            </div>
            <div>
              <p className="font-display font-black text-3xl md:text-4xl text-accent">98%</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">Satisfação</p>
            </div>
          </div>
        </div>

        <div ref={right} className="reveal grid grid-cols-6 grid-rows-6 gap-3 h-[480px] md:h-[560px]">
          <img
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
            alt="Interior do studio com arquitetura industrial"
            loading="lazy"
            className="col-span-4 row-span-4 w-full h-full object-cover rounded-2xl"
          />
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
            alt="Aluno treinando com personal"
            loading="lazy"
            className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
          />
          <img
            src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=600&q=80"
            alt="Equipamentos modernos"
            loading="lazy"
            className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
          />
          <img
            src="https://images.unsplash.com/photo-1591258370814-01609b341790?auto=format&fit=crop&w=800&q=80"
            alt="Comunidade Mova"
            loading="lazy"
            className="col-span-4 row-span-2 w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
