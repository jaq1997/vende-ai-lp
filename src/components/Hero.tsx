import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare } from "lucide-react";

const checkoutLink = import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

const messages = [
  {
    sender: "cliente",
    text: "Boa noite! Vocês têm o produto em estoque? Qual o valor com entrega?",
    time: "21:42",
  },
  {
    sender: "assistente",
    text: "Olá! Temos sim! R$ 89,90 com entrega grátis amanhã cedo. Quer que eu já separe o seu?",
    time: "21:42",
  },
  {
    sender: "cliente",
    text: "Quero sim! Pode me mandar a chave PIX?",
    time: "21:43",
  },
  {
    sender: "assistente",
    text: "Com certeza! Chave PIX gerada. Assim que confirmar, seu pedido já fica reservado! 😉",
    time: "21:43",
  },
];

export const Hero = () => {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showTag, setShowTag] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;

    const loop = (index: number) => {
      if (index >= messages.length) {
        setShowTag(true);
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
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 px-4 bg-[#070e0a]">
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Título Limpo */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15] text-white">
          Transforme seu WhatsApp <br />
          <span className="text-primary">em uma máquina de vendas.</span>
        </h1>

        {/* Subtítulo curto */}
        <p className="text-base sm:text-lg text-zinc-300 mb-8 max-w-xl mx-auto leading-relaxed">
          O funcionário virtual que atende seus clientes, tira dúvidas e fecha vendas 24 horas por dia — para você nunca mais perder dinheiro por demora.
        </p>

        {/* Botão de Ação */}
        <div className="flex justify-center mb-14">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 text-base sm:text-lg rounded-full transition-all duration-300 hover:scale-105"
            onClick={() => window.open(checkoutLink, "_blank", "noopener,noreferrer")}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Quero meu assistente
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Preview do Chat */}
        <div className="mx-auto max-w-md rounded-2xl border border-primary/20 bg-background/80 p-4 text-left shadow-2xl backdrop-blur-md">
          <div className="mb-3 pb-2.5 border-b border-primary/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xs">
                AI
              </div>
              <div>
                <div className="text-xs font-bold text-white">VendeAI Assistente</div>
                <div className="text-[10px] text-primary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Online no seu WhatsApp
                </div>
              </div>
            </div>
            <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Demonstração</span>
          </div>

          <div className="space-y-3 min-h-[210px]">
            {messages.slice(0, visibleMessages).map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`flex ${message.sender === "assistente" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed transition-all duration-300 ${
                    message.sender === "assistente"
                      ? "bg-primary text-primary-foreground font-medium rounded-tr-none shadow-sm"
                      : "bg-card text-foreground border border-primary/20 rounded-tl-none"
                  }`}
                >
                  <div>{message.text}</div>
                  <div
                    className={`text-[9px] mt-1 text-right ${
                      message.sender === "assistente" ? "text-primary-foreground/80" : "text-zinc-400"
                    }`}
                  >
                    {message.time}
                  </div>
                </div>
              </div>
            ))}

            {visibleMessages < messages.length && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-tl-none border border-primary/20 bg-primary/10 px-3.5 py-2.5 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: "0.15s" }} />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" style={{ animationDelay: "0.3s" }} />
                  </span>
                </div>
              </div>
            )}

            {showTag && (
              <div className="pt-1 flex justify-center transition-all duration-500 opacity-100">
                <div className="rounded-full bg-primary/20 border border-primary/30 px-3.5 py-1 text-xs font-semibold text-primary">
                  Venda Concluída • PIX Gerado
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};