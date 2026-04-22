import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const links = [
  { href: "#home", label: "Home" },
  { href: "#modalidades", label: "Modalidades" },
  { href: "#sobre", label: "Sobre" },
  { href: "#localizacao", label: "Localização" },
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
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex h-16 md:h-20 items-center justify-between">
        <a href="#home" className="font-display font-black text-lg md:text-xl tracking-tight">
          STUDIO <span className="text-accent">MOVA</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-foreground/80 hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-5">
            <a href="#cta">Agendar Aula Experimental</a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Abrir menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-ink text-primary-foreground border-none">
            <div className="flex flex-col gap-8 mt-12">
              <span className="font-display font-black text-2xl">
                STUDIO <span className="text-accent">MOVA</span>
              </span>
              <ul className="flex flex-col gap-5">
                {links.map((l) => (
                  <li key={l.href}>
                    <SheetClose asChild>
                      <a href={l.href} className="text-xl font-display font-bold hover:text-accent">
                        {l.label}
                      </a>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <SheetClose asChild>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 w-full">
                  <a href="#cta">Agendar Aula Experimental</a>
                </Button>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
