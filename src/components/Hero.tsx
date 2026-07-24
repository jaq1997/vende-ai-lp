import { Button } from "@/components/ui/button";
import { ShieldCheck, MessageSquare, Sparkles, CheckCircle2 } from "lucide-react";

export const Hero = () => {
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

        {/* SIMULAÇÃO DE CHAT NO WHATSAPP (Dentro do WhatsApp Web) */}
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
                  VendeAI Ativo 24/7
                </div>
              </div>
            </div>
            <div className="text-xs text-emerald-100 font-medium hidden sm:block">
              Simulação de Atendimento
            </div>
          </div>

          {/* Área de Conversa do WhatsApp */}
          <div className="p-4 sm:p-6 bg-[#efeae2] space-y-4">
            {/* Mensagem 1: Cliente (Esquerda) */}
            <div className="flex items-start space-x-2 max-w-md">
              <div className="bg-white text-zinc-800 rounded-2xl rounded-tl-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                Boa noite! Vocês ainda têm horário disponível pra hoje? Qual é o valor do atendimento e entrega?
                <div className="text-[10px] text-zinc-400 text-right mt-1">21:42</div>
              </div>
            </div>

            {/* Mensagem 2: VendeAI (Direita - Balão Verde WhatsApp) */}
            <div className="flex items-start justify-end space-x-2 max-w-md ml-auto">
              <div className="bg-[#d9fdd3] text-zinc-900 rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                Olá! Temos sim! Conseguimos agendar para hoje às 22h ou amanhã às 09h. O valor com entrega inclusa fica por R$ 89,00. Deseja confirmar seu pedido agora?
                <div className="text-[10px] text-emerald-700 text-right mt-1 font-medium">21:42 ✓✓</div>
              </div>
            </div>

            {/* Mensagem 3: Cliente (Esquerda) */}
            <div className="flex items-start space-x-2 max-w-md">
              <div className="bg-white text-zinc-800 rounded-2xl rounded-tl-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                Quero fechar para hoje às 22h por favor! Como faço o pagamento?
                <div className="text-[10px] text-zinc-400 text-right mt-1">21:43</div>
              </div>
            </div>

            {/* Mensagem 4: VendeAI (Direita - Balão Verde WhatsApp) */}
            <div className="flex items-start justify-end space-x-2 max-w-md ml-auto">
              <div className="bg-[#d9fdd3] text-zinc-900 rounded-2xl rounded-tr-xs p-3.5 shadow-xs text-xs sm:text-sm leading-relaxed">
                Perfeito! Seu pedido foi reservado para às 22h. Chave PIX gerada com sucesso. Assim que o pagamento for concluído, seu atendimento estará 100% confirmado!
                <div className="text-[10px] text-emerald-700 text-right mt-1 font-medium">21:43 ✓✓</div>
              </div>
            </div>

            {/* Confirmation Tag */}
            <div className="pt-2 flex items-center justify-center">
              <div className="inline-flex items-center gap-2 bg-emerald-100/90 border border-emerald-300 text-emerald-900 text-xs font-bold px-4 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Atendimento e Venda Concluídos no Automático</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};