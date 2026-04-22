import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const WA_LINK = "https://wa.me/558499095222?text=Olá! Vim pelo site e gostaria de agendar uma aula experimental no Studio MOVA.";

const links = [
  { href: "#home", label: "Home" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#sobre", label: "O Studio" },
  { href: "#galeria", label: "Galeria" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex h-16 md:h-20 items-center justify-between">
        <a href="#home" className="font-display font-black text-xl md:text-2xl tracking-tighter flex items-center gap-2">
          <span className="bg-accent w-8 h-8 flex items-center justify-center text-accent-foreground text-sm">M</span>
          STUDIO <span className="text-accent italic">MOVA</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[13px] uppercase tracking-widest font-semibold text-foreground/70 hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-none px-8 font-bold uppercase tracking-wider text-xs">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">Agendar Aula</a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" className="text-foreground">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#0f0f0f] text-white border-white/10">
            <div className="flex flex-col gap-8 mt-12">
              <span className="font-display font-black text-2xl tracking-tighter">
                STUDIO <span className="text-accent">MOVA</span>
              </span>
              <ul className="flex flex-col gap-6">
                {links.map((l) => (
                  <li key={l.href}>
                    <SheetClose asChild>
                      <a href={l.href} className="text-2xl font-display font-bold hover:text-accent transition-colors">
                        {l.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <SheetClose asChild>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 w-full py-6 text-base font-bold uppercase">
                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer">Agendar Aula Experimental</a>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
