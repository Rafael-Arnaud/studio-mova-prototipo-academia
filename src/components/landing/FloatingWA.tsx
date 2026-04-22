import { MessageCircle, Instagram } from "lucide-react";

const WA_LINK = "https://wa.me/558499095222?text=Olá! Vim pelo site e gostaria de agendar uma aula experimental no Studio MOVA.";
const INSTA_LINK = "https://www.instagram.com/studiomova_pdf/";

export default function FloatingWA() {
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
      <a
        href={INSTA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all"
        aria-label="Siga-nos no Instagram"
      >
        <Instagram className="w-7 h-7" />
      </a>
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
}
