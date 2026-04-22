import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useReveal } from "@/hooks/useReveal";

const depoimentos = [
  {
    name: "Mariana Souza",
    modality: "Personal Training",
    text: "O Mova mudou minha relação com o treino. Em 6 meses ganhei força, disposição e uma rotina que faz sentido. O atendimento é impecável.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&q=80",
  },
  {
    name: "Rafael Lima",
    modality: "Funcional",
    text: "Treinos desafiadores, equipe técnica de altíssimo nível e um ambiente que te faz querer voltar todo dia. Recomendo de olhos fechados.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&q=80",
  },
  {
    name: "Camila Andrade",
    modality: "Pilates",
    text: "Saí de outras academias procurando algo mais sério e cuidadoso. Encontrei tudo isso no Studio Mova. É outra experiência.",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&q=80",
  },
  {
    name: "Thiago Mendes",
    modality: "Musculação",
    text: "Resultados aparecem porque o método funciona. Avaliação detalhada, progressão clara e profissionais que entendem o que estão fazendo.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
  },
];

export default function Depoimentos() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container">
        <div ref={ref} className="reveal max-w-2xl mb-14">
          <p className="text-xs tracking-[0.3em] text-accent font-semibold mb-4">QUEM TREINA, RECOMENDA</p>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tight text-balance">
            Histórias reais.<br />
            <span className="italic">Resultados reais.</span>
          </h2>
        </div>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {depoimentos.map((d) => (
              <CarouselItem key={d.name} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full bg-card border border-border rounded-2xl p-8 flex flex-col">
                  <Quote className="text-accent" size={32} />
                  <p className="mt-5 text-foreground/85 leading-relaxed flex-1">"{d.text}"</p>
                  <div className="mt-6 flex items-center gap-3 pt-6 border-t border-border">
                    <img src={d.photo} alt={d.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-display font-bold">{d.name}</p>
                      <p className="text-xs text-muted-foreground">{d.modality}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-8">
            <CarouselPrevious className="static translate-y-0 h-11 w-11 border-foreground/20 hover:bg-accent hover:text-accent-foreground hover:border-accent" />
            <CarouselNext className="static translate-y-0 h-11 w-11 border-foreground/20 hover:bg-accent hover:text-accent-foreground hover:border-accent" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
