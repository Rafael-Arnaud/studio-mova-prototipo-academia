export default function Sobre() {
  return (
    <section id="sobre" className="py-24 bg-white text-black overflow-hidden">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80" 
                alt="Studio MOVA Interior" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-accent p-8 hidden md:block shadow-2xl">
              <p className="text-white font-display font-black text-6xl leading-none">01</p>
              <p className="text-accent-foreground text-xs font-bold uppercase tracking-widest mt-2">Pau dos Ferros/RN</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
                Manifesto Studio Mova
              </h2>
              <h3 className="font-display font-black text-4xl md:text-5xl lg:text-6xl leading-[0.9] tracking-tighter mb-8">
                TREINAMENTO COM <br />
                PROPÓSITO E REQUINTE.
              </h3>
              <div className="space-y-6 text-black/70 leading-relaxed">
                <p>
                  O Studio MOVA nasceu da necessidade de entregar algo além do convencional em Pau dos Ferros. Acreditamos que o ambiente influencia diretamente no seu rendimento e na sua motivação.
                </p>
                <p>
                  Nossa proposta é unir a ciência do treinamento físico com uma experiência sensorial única. Aqui, cada aluno é tratado de forma individualizada, em um espaço que respira design e exclusividade.
                </p>
                <p className="font-bold text-black italic">
                  "Não somos apenas um lugar para treinar; somos o lugar onde você redefine seus limites em grande estilo."
                </p>
              </div>
            </div>
            
            <div className="pt-8 border-t border-black/10 grid grid-cols-2 gap-8">
              <div>
                <p className="text-3xl font-display font-black mb-1">100%</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-black/50">Focado em Você</p>
              </div>
              <div>
                <p className="text-3xl font-display font-black mb-1">VIP</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-black/50">Atendimento</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
