import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";

const checkoutLink = import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

export const FinalCTA = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-5xl mx-auto text-center rounded-3xl border border-primary/20 bg-background/70 p-10 glass-card">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
          Tenha um assistente de vendas pronto para atender seu WhatsApp agora.
        </h2>
        <p className="text-muted-foreground mb-8 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed">
          Configure em minutos e comece a qualificar leads automaticamente com a inteligência da VendeAI.
        </p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-5 text-lg rounded-full font-semibold transition-all duration-300 hover:scale-105"
          onClick={() => window.open(checkoutLink, "_blank", "noopener,noreferrer")}
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Quero meu assistente
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </section>
  );
};
