import { CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export const EntrepreneurSection = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const steps = [
    { title: "Novo cliente no WhatsApp", desc: "Seu cliente envia uma mensagem perguntando sobre preço, serviço ou produto." },
    { title: "Atendimento imediato inteligente", desc: "O VendeAI entende o contexto e responde na hora, sem fazer o cliente esperar." },
    { title: "Condução e qualificação", desc: "Tira dúvidas de forma amigável e encaminha o cliente direto para a decisão." },
    { title: "Venda ou agendamento concluído", desc: "Pedido confirmado, chave PIX gerada e horário reservado no piloto automático." },
  ];

  return (
    <section className="py-20 lg:py-28 px-4 bg-[#08140e] text-white relative overflow-hidden border-y border-emerald-900/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 mb-3">
            Alta Conversão
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Venda 24/7 no WhatsApp sem contratar funcionários ou se matar de trabalhar
          </h2>
          <p className="text-base sm:text-lg text-emerald-400/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Desenhado para quem vende de verdade, não para quem quer perder tempo com tecnologia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12">
          {/* Card do Diagrama de Passos */}
          <div className="rounded-3xl bg-gradient-to-b from-[#0d2218] to-[#0a1a12] border border-emerald-500/30 p-8 sm:p-10 shadow-2xl relative">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Zap className="w-4 h-4 fill-current" />
              <span>Como o VendeAI trabalha por você</span>
            </div>

            <div className="space-y-6 relative">
              <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-emerald-500/30 -z-0" />

              {steps.map((step, index) => (
                <div key={index} className="flex items-start gap-4 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0 shadow-sm font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div className="bg-[#102a1e] border border-emerald-500/20 rounded-2xl p-4 flex-1 shadow-xs">
                    <h4 className="text-sm font-bold text-white mb-1">{step.title}</h4>
                    <p className="text-xs text-zinc-300 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Texto Explicativo em Destaque com CTA */}
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Deixe seu WhatsApp vendendo no piloto automático
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Chega de perder vendas para a concorrência porque demorou para responder. O VendeAI assume seu atendimento, responde dúvidas de preço e qualifica clientes 24 horas por dia — sem você gastar milhares de reais com contratações.
            </p>

            <ul className="space-y-3 text-xs sm:text-sm text-zinc-200 mb-6">
              <li className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <span>Zero complicação: sem esquemas visuais ou sistemas difíceis</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5" />
                <span>Funciona no seu WhatsApp sem depender de computador ligado</span>
              </li>
              <li className="flex items-start gap-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5" />
                <span>Atendimento humanizado focado em colocar dinheiro no seu bolso</span>
              </li>
            </ul>

            <Button
              size="lg"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-full shadow-md text-sm transition-all hover:scale-105"
              onClick={scrollToPricing}
            >
              Quero meu assistente no WhatsApp ➔
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
