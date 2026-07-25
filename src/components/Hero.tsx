import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ShieldCheck, MessageSquare, CheckCircle2 } from "lucide-react";

export const Hero = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Sequência de animação do chat
    const timers = [
      setTimeout(() => setStep(1), 600),   // Mensagem 1 (Cliente)
      setTimeout(() => setStep(2), 2200),  // VendeAI digitando 1
      setTimeout(() => setStep(3), 3600),  // Mensagem 2 (VendeAI)
      setTimeout(() => setStep(4), 5200),  // Mensagem 3 (Cliente)
      setTimeout(() => setStep(5), 6600),  // VendeAI digitando 2
      setTimeout(() => setStep(6), 8000),  // Mensagem 4 (VendeAI)
      setTimeout(() => setStep(7), 9500),  // Mensagem 5 (Cliente)
      setTimeout(() => setStep(8), 10800), // Badge Final
    ];

    return () => timers.forEach((timer) => clearTimeout(timer));
  }, []);

  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="pt-32 pb-16 lg:pt-36 lg:pb-24 px-4 bg-gradient-to-b from-emerald-50/60 via-white to-zinc-50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* H1 Principal (Sem Badges) */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-900 tracking-tight leading-[1.15] mb-6 max-w-4xl mx-auto">
          Automatize seu WhatsApp e venda todos os dias no piloto automático.
        </h1>

        {/* Subtítulo */}
        <p className="text-base sm:text-xl text-zinc-600 max-w-3xl mx-auto leading-relaxed mb-8">
          O VendeAI atende seus clientes, tira dúvidas sobre produtos e serviços e fecha vendas 24 horas por dia — sem você perder dinheiro por demora.
        </p>

        {/* Botão CTA Principal */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-9 py-6 rounded-full shadow-md text-base transition-all hover:scale-105"
            onClick={scrollToPricing}
          >
            Quero meu assistente ➔
          </Button>
        </div>

        {/* Garantias em Texto */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-zinc-500 font-medium mb-14">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>7 dias de garantia incondicional</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span>Pronto em 5 minutos • Cancele a qualquer momento</span>
          </div>
        </div>

        {/* SIMULAÇÃO DE CHAT NO WHATSAPP (Dentro do WhatsApp Web Animado) */}
        <div className="max-w-3xl mx-auto rounded-2xl bg-white border border-emerald-200/80 shadow-xl overflow-hidden text-left relative transition-all hover:shadow-2xl">
          {/* Header do WhatsApp Web */}
          <div className="bg-[#075e54] text-white px-4 sm:px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-xs text-white">
                VA
              </div>
              <div>
                <div className="text-sm font-bold">WhatsApp • Atendimento da Loja</div>
                <div className="text-[11px] text-emerald-200 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {step === 2 || step === 5 ? "VendeAI digitando..." : "VendeAI Ativo 24/7"}
                </div>
              </div>
            </div>
            <div className="text-xs text-emerald-100 font-medium hidden sm:block">
              Simulação de Atendimento Noturno
            </div>
          </div>

          {/* Área de Conversa do WhatsApp Animada */}
          <div className="p-4 sm:p-6 bg-[#efeae2] space-y-4 min-h-[380px]">
            {/* Mensagem 1: Cliente envia FOTO REAL (Esquerda) */}
            {step >= 1 && (
              <div className="flex items-start space-x-2 max-w-xs sm:max-w-md animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="bg-white text-zinc-800 rounded-2xl rounded-tl-xs p-3 shadow-xs text-xs sm:text-sm leading-relaxed space-y-2 border border-zinc-200/60">
                  <div className="overflow-hidden rounded-xl bg-zinc-100 border border-zinc-200/80 p-1 flex items-center justify-center max-h-56">
                    <img
                      src="/tshirt-black.webp"
                      alt="Camiseta Oversized Preta"
                      className="w-full h-44 object-contain rounded-lg"
                    />
                  </div>
                  <div>Boa noite, vi essa camiseta no catálogo de vocês. Gostaria de saber se tem tamanho M a pronta entrega?</div>
                  <div className="text-[10px] text-zinc-400 text-right mt-1">21:42</div>
                </div>
              </div>
            )}

            {/* Balão de Digitando do VendeAI 1 */}
            {step === 2 && (
              <div className="flex items-start justify-end max-w-xs sm:max-w-md ml-auto animate-in fade-in duration-200">
                <div className="bg-[#d9fdd3] text-zinc-700 rounded-full px-4 py-2 shadow-xs flex items-center space-x-1.5 border border-emerald-200/60">
                  <span className="text-[11px] text-emerald-800 font-semibold">VendeAI digitando</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Mensagem 2: VendeAI Responde (Direita) */}
            {step >= 3 && (
              <div className="flex items-start justify-end space-x-2 max-w-xs sm:max-w-md ml-auto animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="bg-[#d9fdd3] text-zinc-900 rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed space-y-1">
                  <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    VendeAI
                  </div>
                  <div>Olá! Temos sim o tamanho M a pronta entrega! O valor é R$ 129,00. Deseja finalizar sua compra por PIX ou cartão de crédito?</div>
                  <div className="text-[10px] text-emerald-700 text-right mt-1 font-medium">21:42 ✓✓</div>
                </div>
              </div>
            )}

            {/* Mensagem 3: Cliente Escolhe PIX (Esquerda) */}
            {step >= 4 && (
              <div className="flex items-start space-x-2 max-w-xs sm:max-w-md animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="bg-white text-zinc-800 rounded-2xl rounded-tl-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                  Quero no PIX! Como faço para retirar amanhã?
                  <div className="text-[10px] text-zinc-400 text-right mt-1">21:43</div>
                </div>
              </div>
            )}

            {/* Balão de Digitando do VendeAI 2 */}
            {step === 5 && (
              <div className="flex items-start justify-end max-w-xs sm:max-w-md ml-auto animate-in fade-in duration-200">
                <div className="bg-[#d9fdd3] text-zinc-700 rounded-full px-4 py-2 shadow-xs flex items-center space-x-1.5 border border-emerald-200/60">
                  <span className="text-[11px] text-emerald-800 font-semibold">VendeAI digitando</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            {/* Mensagem 4: VendeAI Envia Link Fictício Seguro (Direita) */}
            {step >= 6 && (
              <div className="flex items-start justify-end space-x-2 max-w-xs sm:max-w-md ml-auto animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="bg-[#d9fdd3] text-zinc-900 rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed space-y-1">
                  <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    VendeAI
                  </div>
                  <div>
                    Perfeito! Segue o link seguro para pagamento via PIX ou Cartão: <span className="underline text-emerald-800 font-bold">pay.vendeai.com/c123</span>. A retirada na loja fica disponível amanhã logo a partir das 09h da manhã!
                  </div>
                  <div className="text-[10px] text-emerald-700 text-right mt-1 font-medium">21:43 ✓✓</div>
                </div>
              </div>
            )}

            {/* Mensagem 5: Cliente Encerra Confirmando (Esquerda) */}
            {step >= 7 && (
              <div className="flex items-start space-x-2 max-w-xs sm:max-w-md animate-in fade-in slide-in-from-bottom-3 duration-300">
                <div className="bg-white text-zinc-800 rounded-2xl rounded-tl-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                  Perfeito! Amanhã vou aí retirar. Obrigado!
                  <div className="text-[10px] text-zinc-400 text-right mt-1">21:44</div>
                </div>
              </div>
            )}

            {/* Confirmation Badge Final */}
            {step >= 8 && (
              <div className="pt-2 flex items-center justify-center animate-in zoom-in-95 fade-in duration-400">
                <div className="inline-flex items-center gap-2 bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Pedido Confirmado • Retirada Agendada para Amanhã às 09h</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};