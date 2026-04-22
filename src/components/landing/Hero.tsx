import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const WA_LINK = "https://wa.me/558499095222?text=Olá! Vim pelo site e gostaria de agendar uma aula experimental no Studio MOVA.";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-[#0f0f0f]">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
          alt="Ambiente premium do Studio MOVA em Pau dos Ferros - Treinamento Personalizado"
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f] via-[#0f0f0f]/80 to-transparent" />
      </div>

      <div className="container relative z-10 pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Experiência única de treino em Pau dos Ferros
          </div>
          
          <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-white mb-6 animate-fade-in-up">
            O PADRÃO QUE <br />
            <span className="text-accent italic">VOCÊ MERECE.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed mb-10 animate-fade-in-up [animation-delay:200ms]">
            Ambiente premium, metodologia exclusiva e resultados acima da média. 
            Viva a experiência <span className="text-white font-bold">Studio MOVA</span>.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:400ms]">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-none px-10 h-16 text-sm font-black uppercase tracking-widest shadow-[0_0_30px_rgba(255,165,0,0.2)]"
            >
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
                Agendar Aula Experimental <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-none px-10 h-16 text-sm font-black uppercase tracking-widest border-white/20 text-white hover:bg-white hover:text-[#0f0f0f] bg-transparent transition-all"
            >
              <a href="#diferenciais">Explorar Diferenciais</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Vertical text decoration */}
      <div className="absolute right-10 bottom-10 hidden lg:block">
        <p className="text-white/10 text-[120px] font-black leading-none select-none -rotate-90 origin-bottom-right translate-y-[-20%]">
          MOVA
        </p>
      </div>
    </section>
  );
}
