import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, CheckCircle2 } from "lucide-react";

const checkoutSemestral = import.meta.env.VITE_KIWIFY_SEMESTRAL_URL ?? "https://pay.kiwify.com.br/0yqq7K6";

export const FinalCTA = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(checkoutSemestral, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="py-20 lg:py-28 px-4 relative text-center bg-gradient-to-b from-[#070e0a] via-[#0c1c13] to-[#070e0a]">
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 tracking-tight leading-tight">
          Pronto para transformar seu WhatsApp em uma máquina de vendas?
        </h2>

        <p className="text-sm sm:text-base text-zinc-300 mb-6 max-w-xl mx-auto leading-relaxed">
          Chega de ficar preso ao celular respondendo as mesmas perguntas. Garanta seu Vendedor Inteligente agora mesmo.
        </p>

        <div className="flex flex-wrap justify-center gap-3 text-xs sm:text-sm text-zinc-300 mb-8 font-medium">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            Configuração rápida e autônoma
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            Atendimento imediato 24h
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            Sem complicação técnica
          </span>
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 text-base rounded-full transition-all hover:scale-105"
            onClick={scrollToPricing}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Quero meu assistente
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <span className="text-[11px] text-zinc-400">
            Acesso liberado imediatamente após a confirmação do pagamento.
          </span>
        </div>
      </div>
    </section>
  );
};
