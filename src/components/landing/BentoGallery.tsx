const images = [
  {
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80",
    alt: "Equipamentos modernos de musculação no Studio MOVA em Pau dos Ferros",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80",
    alt: "Arquitetura e iluminação sofisticada do Studio MOVA",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80",
    alt: "Pesos livres e área de treinamento funcional premium",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1590239068512-6c37158fe9c9?auto=format&fit=crop&w=800&q=80",
    alt: "Interior exclusivo e climatizado para treinos personalizados",
    className: "md:col-span-1 md:row-span-1",
  },
];

export default function BentoGallery() {
  return (
    <section id="galeria" className="py-24 bg-[#0f0f0f]">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-accent font-bold uppercase tracking-[0.3em] text-xs mb-4">
            Nossa Estrutura
          </h2>
          <h3 className="font-display font-black text-4xl md:text-5xl text-white tracking-tighter uppercase">
            Sinta o Ambiente
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-4 h-[1000px] md:h-[800px]">
          {images.map((img, i) => (
            <div 
              key={i} 
              className={`relative overflow-hidden group ${img.className}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold uppercase tracking-[0.2em] border border-white/30 px-4 py-2">Ver Detalhes</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
