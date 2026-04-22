import { useEffect } from "react";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Diferenciais from "@/components/landing/Diferenciais";
import Sobre from "@/components/landing/Sobre";
import BentoGallery from "@/components/landing/BentoGallery";
import Footer from "@/components/landing/Footer";
import HorarioFuncionamento from "@/components/landing/HorarioFuncionamento";
import FloatingWA from "@/components/landing/FloatingWA";

const Index = () => {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-foreground selection:bg-accent selection:text-white grain">
      <Navbar />
      <Hero />
      <div className="reveal">
        <Diferenciais />
      </div>
      <div className="reveal">
        <Sobre />
      </div>
      <div className="reveal">
        <BentoGallery />
      </div>
      <div className="reveal">
        <HorarioFuncionamento />
      </div>
      <Footer />
      <FloatingWA />
    </main>
  );
};

export default Index;
