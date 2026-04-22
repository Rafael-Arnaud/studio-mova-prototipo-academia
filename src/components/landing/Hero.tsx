import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 md:pt-20">
      <div className="grid lg:grid-cols-2 min-h-[88vh]">
        {/* Esquerda — preto */}
        <div className="bg-ink text-primary-foreground flex items-center relative overflow-hidden">
          <div className="absolute inset-0 grain opacity-60 pointer-events-none" />
          <div className="relative px-6 md:px-12 lg:px-20 py-20 lg:py-0 max-w-2xl mx-auto lg:mx-0">
            <p className="text-xs md:text-sm tracking-[0.3em] text-accent font-semibold mb-6 animate-fade-in">
              STUDIO BOUTIQUE DE TREINAMENTO
            </p>
            <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-balance animate-fade-in-up">
              Movimente sua{" "}
              <span className="italic font-black text-accent">melhor versão.</span>
            </h1>
            <p className="mt-8 text-base md:text-lg text-primary-foreground/70 max-w-lg leading-relaxed animate-fade-in-up [animation-delay:120ms]">
              Treinamento personalizado, ambiente exclusivo e metodologia eficiente
              para você alcançar resultados reais — com bem-estar de verdade.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:240ms]">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-7 h-12"
              >
                <a href="#cta">
                  Agendar Aula Experimental <ArrowRight className="ml-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full px-7 h-12 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-ink"
              >
                <a href="#modalidades">Ver Modalidades</a>
              </Button>
            </div>
          </div>
        </div>

        {/* Direita — imagem */}
        <div className="relative min-h-[60vh] lg:min-h-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1400&q=80"
            alt="Atleta treinando em studio boutique com iluminação dramática"
            className="absolute inset-0 w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink/40 via-transparent to-transparent" />

          {/* Selo flutuante */}
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 bg-background/95 backdrop-blur rounded-2xl p-5 shadow-2xl animate-scale-in [animation-delay:400ms] max-w-[220px]">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80",
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-9 h-9 rounded-full border-2 border-background object-cover"
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 font-display font-extrabold text-lg leading-tight">
              +500 alunos <span className="text-accent">ativos</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">treinando agora no Mova</p>
          </div>
        </div>
      </div>
    </section>
  );
}
