import { Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="localizacao" className="bg-ink text-primary-foreground pt-20 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <p className="font-display font-black text-2xl tracking-tight">
              STUDIO <span className="text-accent">MOVA</span>
            </p>
            <p className="mt-4 text-primary-foreground/70 leading-relaxed text-sm">
              Movimente sua melhor versão. Treinamento boutique, comunidade real,
              resultado de verdade.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Instagram do Studio Mova"
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-[0.2em] text-accent mb-5">
              Contato
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" /> (00) 0000-0000
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" /> contato@studiomova.com.br
              </li>
              <li>
                <a
                  href="https://wa.me/0000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="text-accent hover:underline"
                >
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-[0.2em] text-accent mb-5">
              Endereço
            </h3>
            <p className="text-sm text-primary-foreground/80 flex gap-3">
              <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
              <span>
                Rua Exemplo, 123 — Bairro<br />
                Cidade/UF · CEP 00000-000
              </span>
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-4 text-accent text-sm hover:underline"
            >
              Abrir no Google Maps →
            </a>
          </div>

          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-[0.2em] text-accent mb-5">
              Horários
            </h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-accent" />
                <span>Seg–Sex · 06h às 22h</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-accent" />
                <span>Sábado · 08h às 14h</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={16} className="text-accent" />
                <span>Domingo · Fechado</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Studio Mova. Todos os direitos reservados.</p>
          <p>Movimente sua melhor versão.</p>
        </div>
      </div>
    </footer>
  );
}
