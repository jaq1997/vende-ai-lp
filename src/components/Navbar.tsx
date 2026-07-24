import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

const checkoutLink = import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

export const Navbar = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#070e0a]/90 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
            <MessageSquare className="w-4 h-4" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">VendeAI</span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm">
          <button
            onClick={() => scrollToSection("features")}
            className="text-zinc-300 hover:text-primary transition-colors font-medium"
          >
            Recursos
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-zinc-300 hover:text-primary transition-colors font-medium"
          >
            Como Funciona
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="text-zinc-300 hover:text-primary transition-colors font-medium"
          >
            Planos
          </button>
          <button
            onClick={() => scrollToSection("footer")}
            className="text-zinc-300 hover:text-primary transition-colors font-medium"
          >
            Contato
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-5 text-xs sm:text-sm transition-all"
            onClick={() => scrollToSection("pricing")}
          >
            Quero meu assistente
          </Button>
        </div>
      </div>
    </nav>
  );
};