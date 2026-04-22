import { Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2 space-y-6">
            <a href="#home" className="inline-block">
              <img src="/logo.png" alt="Studio MOVA" className="h-12 w-auto mb-4" />
            </a>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Elevando o conceito de treinamento personalizado em Pau dos Ferros. 
              Privacidade, metodologia e exclusividade.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/studiomova_pdf/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent transition-all text-white">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-accent">Contatos</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>R. da Independência, 2010, Pau dos Ferros - RN, 59900-000</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="https://wa.me/558499095222" className="hover:text-accent transition-colors">(84) 99909-5222</a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-bold uppercase tracking-widest text-xs text-accent">Funcionamento</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li>Seg - Sex: 05h às 21h</li>
              <li>Sábado: 07h às 11h</li>
              <li>Domingo: Fechado</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-white/30">
          <p>© {new Date().getFullYear()} Studio MOVA. Todos os direitos reservados.</p>
          <p>CNPJ: 00.000.000/0000-00</p>
          <a href="#" className="hover:text-accent">Desenvolvido por Studio Mova</a>
        </div>
      </div>
    </footer>
  );
}
