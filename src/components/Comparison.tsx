import { X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Comparison = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 lg:py-28 px-4 bg-zinc-50 border-b border-emerald-100/60">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
          Comparativo
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 mb-3 tracking-tight">
          A solução que faz a diferença no seu caixa
        </h2>
        <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto mb-14 leading-relaxed">
          Atenda seus clientes, tire dúvidas e venda todos os dias no WhatsApp de forma simples, rápida e 100% automática.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left items-stretch">
          {/* Sem VendeAI */}
          <div className="rounded-2xl bg-white border border-red-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <h3 className="text-lg font-bold text-red-600">Sem o VendeAI</h3>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-zinc-600">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>WhatsApp bagunçado e cheio de mensagens acumuladas</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>Perda constante de vendas por demora no atendimento</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>Trabalho manual cansativo respondendo as mesmas perguntas à noite</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>Sistemas difíceis que exigem horas criando esquemas complicados</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </div>
                  <span>Clientes migrando para a concorrência por falta de resposta imediata</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Com VendeAI (DESTAQUE COM BOTAO CTA DENTRO) */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-green-50/50 to-emerald-100/30 border-2 border-primary p-6 sm:p-8 flex flex-col justify-between shadow-md relative">
            <div className="absolute -top-3 left-6 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
              Solução Completa
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6 mt-1">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <h3 className="text-lg font-bold text-zinc-900">Com o VendeAI</h3>
              </div>

              <ul className="space-y-4 text-xs sm:text-sm text-zinc-800 font-medium mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Vendedor Inteligente 24/7</strong> atendendo seus clientes sem parar</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Pronto em 5 minutos</strong> diretamente no seu WhatsApp</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Sem sistemas difíceis</strong>, sem complicação e sem precisar entender de computador</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Respostas automáticas de preços</strong>, serviços e produtos</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span><strong>Tranquilidade total</strong> para você vender mais sem precisar contratar um funcionário extra</span>
                </li>
              </ul>
            </div>

            <Button
              size="lg"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-5 rounded-full shadow-md text-sm transition-all hover:scale-[1.02]"
              onClick={scrollToPricing}
            >
              Quero meu assistente agora ➔
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
