import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

export const Navbar = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center">
      <nav className="bg-white/90 backdrop-blur-md border border-zinc-200/80 shadow-md rounded-full px-4 sm:px-6 py-2.5 flex items-center gap-4 sm:gap-8 max-w-fit">
        {/* Brand Logo */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <MessageSquare className="w-3.5 h-3.5" />
          </div>
          <span className="text-base font-extrabold text-zinc-900 tracking-tight">VendeAI</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6 text-xs font-semibold">
          <button
            onClick={() => scrollToSection("features")}
            className="text-zinc-600 hover:text-primary transition-colors"
          >
            Recursos
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-zinc-600 hover:text-primary transition-colors"
          >
            Como Funciona
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="text-zinc-600 hover:text-primary transition-colors"
          >
            Planos
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="text-zinc-600 hover:text-primary transition-colors"
          >
            FAQ
          </button>
        </div>

        {/* Action Button */}
        <Button
          size="sm"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-4 text-xs transition-all shadow-xs"
          onClick={() => scrollToSection("pricing")}
        >
          Quero meu assistente
        </Button>
      </nav>
    </div>
  );
};