import { Shield, Target, Award } from "lucide-react";

const items = [
  {
    icon: Shield,
    title: "Ambiente Exclusivo",
    description: "Um espaço planejado para quem busca privacidade, conforto e sofisticação durante o treinamento.",
  },
  {
    icon: Target,
    title: "Treino Personalizado",
    description: "Metodologia adaptada aos seus objetivos reais, com acompanhamento de perto em cada movimento.",
  },
  {
    icon: Award,
    title: "Estrutura de Elite",
    description: "Equipamentos de última geração e profissionais altamente qualificados para sua performance.",
  },
];

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 bg-[#0f0f0f] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
              Por que nos escolher
            </h2>
            <h3 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white leading-none tracking-tighter">
              EXCELÊNCIA EM <br />
              CADA DETALHE.
            </h3>
          </div>
          <p className="text-white/50 max-w-xs text-sm leading-relaxed mb-2">
            Não somos apenas uma academia. Somos um studio focado na sua melhor performance e bem-estar.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5">
          {items.map((item, i) => (
            <div 
              key={i} 
              className="bg-[#0f0f0f] p-10 md:p-14 hover:bg-white/5 transition-colors group relative overflow-hidden"
            >
              <item.icon className="w-12 h-12 text-accent mb-8 group-hover:scale-110 transition-transform duration-500" />
              <h4 className="font-display font-bold text-xl text-white mb-4 uppercase tracking-wider">
                {item.title}
              </h4>
              <p className="text-white/40 leading-relaxed text-sm">
                {item.description}
              </p>
              
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent/20 transition-all group-hover:border-accent opacity-0 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
      
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.02]">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white" />
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-white" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-white" />
      </div>
    </section>
  );
}
