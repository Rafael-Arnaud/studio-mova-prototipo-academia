import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Diferenciais from "@/components/landing/Diferenciais";
import Modalidades from "@/components/landing/Modalidades";
import Sobre from "@/components/landing/Sobre";
import Numeros from "@/components/landing/Numeros";
import Depoimentos from "@/components/landing/Depoimentos";
import CTAFinal from "@/components/landing/CTAFinal";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Diferenciais />
      <Modalidades />
      <Sobre />
      <Numeros />
      <Depoimentos />
      <CTAFinal />
      <Footer />
    </main>
  );
};

export default Index;
