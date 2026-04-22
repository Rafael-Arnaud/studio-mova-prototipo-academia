import { MessageCircle } from "lucide-react";

const WA_LINK = "https://wa.me/558499095222?text=Olá! Vim pelo site e gostaria de agendar uma aula experimental no Studio MOVA.";

export default function FloatingWA() {
  return (
    <a
      href={WA_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-current" />
    </a>
  );
}
