import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";

const checkoutLink = import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

const messages = [
  {
    sender: "assistente",
    text: "Olá! Sou a VendeAI, seu assistente comercial no WhatsApp. Posso responder e qualificar seu cliente agora.",
  },
  {
    sender: "cliente",
    text: "Quero saber sobre entrega e preço para meu pedido.",
  },
  {
    sender: "assistente",
    text: "Claro! Vou confirmar o valor, prazo e te encaminhar para a próxima etapa com rapidez.",
  },
];

export const Hero = () => {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showLeadTag, setShowLeadTag] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;

    const loop = (index: number) => {
      if (index >= messages.length) {
        setShowLeadTag(true);
        return;
      }

      timeoutId = window.setTimeout(() => {
        setVisibleMessages(index + 1);
        loop(index + 1);
      }, index === 0 ? 800 : 1200);
    };

    loop(0);

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="mb-6 text-sm uppercase tracking-[0.3em] text-primary font-semibold">
          Assistente de Vendas com IA no WhatsApp
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Seu WhatsApp é uma bagunça?
          <br />
          <span className="gradient-text">Venda enquanto dorme.</span>
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
          Um assistente de inteligência artificial que responde, qualifica e organiza seus leads automaticamente no WhatsApp para você nunca mais perder uma venda por demora.
        </p>

        <div className="flex justify-center mb-16">
          <Button
            size="lg"
            className="hero-glow bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full font-semibold transition-all duration-300 hover:scale-105"
            onClick={() => window.open(checkoutLink, "_blank", "noopener,noreferrer")}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Quero meu assistente agora
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="mx-auto mb-14 max-w-xl rounded-[28px] border border-primary/20 bg-background/70 p-4 shadow-lg backdrop-blur-sm">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary/70" />
              <div className="h-3 w-3 rounded-full bg-primary/50" />
              <div className="h-3 w-3 rounded-full bg-primary/30" />
            </div>
            <span className="text-xs text-muted-foreground">Preview de conversa</span>
          </div>

          <div className="space-y-3">
            {messages.slice(0, visibleMessages).map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`flex ${message.sender === "assistente" ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 text-left text-sm transition-all duration-500 ${
                    message.sender === "assistente"
                      ? "bg-primary/15 text-foreground border border-primary/20"
                      : "bg-card text-foreground border border-primary/20"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {visibleMessages < messages.length && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-primary/20 bg-primary/10 px-4 py-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                    <span className="h-2 w-2 animate-pulse rounded-full bg-primary" style={{ animationDelay: "0.15s" }} />
                    <span className="h-2 w-2 animate-pulse rounded-full bg-primary" style={{ animationDelay: "0.3s" }} />
                  </span>
                </div>
              </div>
            )}

            {showLeadTag && (
              <div className="flex justify-end transition-opacity duration-700 opacity-100">
                <div className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Lead quente
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-primary/10 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-sm text-muted-foreground">
            <div>
              <div className="text-3xl font-bold gradient-text mb-1">24/7</div>
              <div>Sempre disponível</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-1">0</div>
              <div>Vendas perdidas por demora</div>
            </div>
            <div>
              <div className="text-3xl font-bold gradient-text mb-1">5 min</div>
              <div>Pra configurar</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};