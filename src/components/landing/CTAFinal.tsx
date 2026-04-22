import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";

export default function CTAFinal() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="cta" className="bg-accent text-accent-foreground py-24 md:py-32">
      <div ref={ref} className="reveal container text-center max-w-3xl">
        <p className="text-xs tracking-[0.3em] font-semibold mb-6 opacity-80">VAMOS COMEÇAR?</p>
        <h2 className="font-display font-black text-5xl md:text-6xl lg:text-7xl tracking-tight text-balance">
          Pronto para <span className="italic">se mover?</span>
        </h2>
        <p className="mt-6 text-lg md:text-xl opacity-90 max-w-xl mx-auto leading-relaxed">
          Agende sua aula experimental gratuita e descubra por que o Studio Mova é
          diferente. Estamos te esperando.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-ink text-primary-foreground hover:bg-ink/90 rounded-full px-8 h-14 text-base"
          >
            <a href="https://wa.me/558499095222?text=Olá! Gostaria de agendar uma aula experimental." target="_blank" rel="noreferrer">
              <MessageCircle className="mr-1" /> Falar no WhatsApp
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full px-8 h-14 text-base bg-transparent border-ink/30 text-ink hover:bg-ink hover:text-primary-foreground"
          >
            <a href="#localizacao">Visitar o Studio</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
