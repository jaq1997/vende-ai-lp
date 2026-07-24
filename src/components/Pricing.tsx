import { Button } from "@/components/ui/button";
import { Check, ShieldCheck, Star } from "lucide-react";

const kiwifyMensal = import.meta.env.VITE_KIWIFY_MENSAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifyTrimestral = import.meta.env.VITE_KIWIFY_TRIMESTRAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifySemestral = import.meta.env.VITE_KIWIFY_SEMESTRAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifyAnual = import.meta.env.VITE_KIWIFY_ANUAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 lg:py-28 px-4 relative bg-[#070e0a]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
            Escolha o plano ideal para a sua loja
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Sem complicações. Escolha o Vendedor Inteligente ideal para automatizar seu WhatsApp e multiplicar suas vendas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-16">
          {/* Card 1: Mensal */}
          <div className="rounded-2xl bg-[#0b1712] border border-primary/20 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Mensal
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Acesso Mensal</h3>
              <p className="text-xs text-zinc-400 mb-5 leading-relaxed min-h-[36px]">
                Plano Teste — Experimente o poder do VendeAI no seu negócio.
              </p>

              <div className="mb-5 pb-5 border-b border-primary/15">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-400 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-white">127</span>
                  <span className="text-xs text-zinc-400">,00</span>
                </div>
                <span className="text-[11px] text-zinc-400 block mt-1">por mês • sem fidelidade</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Setup Plug & Play (5 min)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Sem fidelidade</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyMensal, "_blank", "noopener,noreferrer")}
            >
              Garantir Mensal
            </Button>
          </div>

          {/* Card 2: Trimestral */}
          <div className="rounded-2xl bg-[#0b1712] border border-primary/20 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Trimestral
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Acesso Trimestral</h3>
              <p className="text-xs text-zinc-400 mb-5 leading-relaxed min-h-[36px]">
                Plano Varejo — O fôlego que seu negócio precisa para crescer.
              </p>

              <div className="mb-5 pb-5 border-b border-primary/15">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-400 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-white">297</span>
                  <span className="text-xs text-zinc-400">,00</span>
                </div>
                <span className="text-[11px] text-zinc-400 block mt-1">a cada 3 meses</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Setup Plug & Play (5 min)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Suporte via WhatsApp</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyTrimestral, "_blank", "noopener,noreferrer")}
            >
              Garantir Trimestral
            </Button>
          </div>

          {/* Card 3: Semestral - HERO / DESTAQUE PRINCIPAL COM HOVER DESTACADO */}
          <div className="rounded-2xl bg-[#0e241b] border-2 border-primary p-6 flex flex-col justify-between relative shadow-2xl scale-[1.03] lg:scale-[1.05] z-10 transition-all duration-300 hover:scale-[1.07] hover:shadow-2xl hover:shadow-primary/20">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md whitespace-nowrap">
              <Star className="w-3 h-3 fill-current" />
              <span>Mais Recomendado</span>
            </div>

            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-[11px] font-bold text-primary mb-3 mt-1">
                Semestral
              </div>
              <h3 className="text-xl font-extrabold text-white mb-1">Plano Crescimento</h3>
              <p className="text-xs text-zinc-200 mb-5 leading-relaxed min-h-[36px]">
                O seu braço direito. 6 meses de vendas automáticas.
              </p>

              <div className="mb-5 pb-5 border-b border-primary/25">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-400 font-semibold">R$</span>
                  <span className="text-4xl font-extrabold text-white">497</span>
                  <span className="text-xs text-zinc-400">,00</span>
                </div>
                <span className="text-[11px] text-zinc-300 block mt-1">a cada 6 meses</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-100 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Ativação rápida em 5 minutos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Qualificação automática de leads</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Prioridade no suporte</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-extrabold py-5 text-xs rounded-full shadow-lg transition-all hover:scale-[1.02]"
              onClick={() => window.open(kiwifySemestral, "_blank", "noopener,noreferrer")}
            >
              Garantir Plano Crescimento
            </Button>
          </div>

          {/* Card 4: Anual (Ancoragem de Preço) */}
          <div className="rounded-2xl bg-[#0b1712] border border-primary/20 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Anual
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Plano Evolux Pro</h3>
              <p className="text-xs text-zinc-400 mb-5 leading-relaxed min-h-[36px]">
                Tranquilidade total para quem quer escala.
              </p>

              <div className="mb-5 pb-5 border-b border-primary/15">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-400 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-white">997</span>
                  <span className="text-xs text-zinc-400">,00</span>
                </div>
                <span className="text-[11px] text-zinc-400 block mt-1">por ano • economize R$ 520</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Todos os benefícios do Semestral</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Suporte VIP Evolux360</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Economize R$ 520 no ano</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyAnual, "_blank", "noopener,noreferrer")}
            >
              Garantir Plano Anual
            </Button>
          </div>
        </div>

        {/* Box de Garantia Incondicional de 7 Dias */}
        <div className="rounded-2xl border border-primary/20 bg-background/60 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-white mb-1">Garantia Incondicional de 7 Dias</h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Teste o VendeAI por 7 dias. Se você entender que ele não é o ideal para a sua loja, basta nos enviar uma mensagem e devolvemos 100% do seu investimento sem burocracia. Risco zero para você.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
