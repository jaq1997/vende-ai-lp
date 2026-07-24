import { Button } from "@/components/ui/button";
import { Check, ShieldCheck, Star } from "lucide-react";

const kiwifyMensal = import.meta.env.VITE_KIWIFY_MENSAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifyTrimestral = import.meta.env.VITE_KIWIFY_TRIMESTRAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifySemestral = import.meta.env.VITE_KIWIFY_SEMESTRAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";
const kiwifyAnual = import.meta.env.VITE_KIWIFY_ANUAL_URL ?? import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 lg:py-28 px-4 relative bg-white border-b border-emerald-100/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            Planos & Investimento
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 mb-3 tracking-tight">
            Escolha o plano ideal para a sua loja
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Sem contratos longos ou complicações. Escolha a melhor opção para colocar um Vendedor Inteligente atendendo no seu WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-16">
          {/* Card 1: Mensal */}
          <div className="rounded-2xl bg-zinc-50 border border-emerald-100 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03]">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Mensal
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-1">Acesso Mensal</h3>
              <p className="text-xs text-zinc-500 mb-5 leading-relaxed min-h-[36px]">
                Plano Teste — Experimente o poder do VendeAI no seu negócio.
              </p>

              <div className="mb-5 pb-5 border-b border-zinc-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-500 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-zinc-900">127</span>
                  <span className="text-xs text-zinc-500">,00</span>
                </div>
                <span className="text-[11px] text-zinc-500 block mt-1">cobrança mensal • cancele a qualquer momento</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-600">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Ativação simples em 5 minutos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Cancele a qualquer momento</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyMensal, "_blank", "noopener,noreferrer")}
            >
              Garantir Mensal
            </Button>
          </div>

          {/* Card 2: Trimestral */}
          <div className="rounded-2xl bg-zinc-50 border border-emerald-100 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03]">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Trimestral
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-1">Acesso Trimestral</h3>
              <p className="text-xs text-zinc-500 mb-5 leading-relaxed min-h-[36px]">
                Plano Varejo — O fôlego que seu negócio precisa para crescer.
              </p>

              <div className="mb-5 pb-5 border-b border-zinc-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-500 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-zinc-900">297</span>
                  <span className="text-xs text-zinc-500">,00</span>
                </div>
                <span className="text-[11px] text-zinc-500 block mt-1">renovação a cada 3 meses</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-600">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Ativação simples em 5 minutos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Suporte via WhatsApp</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyTrimestral, "_blank", "noopener,noreferrer")}
            >
              Garantir Trimestral
            </Button>
          </div>

          {/* Card 3: Semestral - DESTAQUE ABSOLUTO / MAIS RECOMENDADO */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-green-50/70 to-emerald-100/40 border-2 border-primary p-6 flex flex-col justify-between relative shadow-xl scale-[1.04] z-10 transition-all duration-300 hover:scale-[1.07]">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md whitespace-nowrap">
              <Star className="w-3 h-3 fill-current" />
              <span>Mais Recomendado</span>
            </div>

            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-[11px] font-bold text-primary mb-3 mt-1">
                Semestral
              </div>
              <h3 className="text-xl font-extrabold text-zinc-900 mb-1">Plano Crescimento</h3>
              <p className="text-xs text-zinc-600 mb-4 leading-relaxed min-h-[36px]">
                O seu braço direito. 6 meses de vendas automáticas.
              </p>

              <div className="mb-5 pb-5 border-b border-emerald-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-500 font-semibold">R$</span>
                  <span className="text-4xl font-extrabold text-zinc-900">497</span>
                  <span className="text-xs text-zinc-500">,00</span>
                </div>
                <div className="mt-2 inline-flex items-center px-2.5 py-1 rounded bg-primary/15 border border-primary/30 text-[11px] font-bold text-primary">
                  Apenas R$ 82,80/mês • Economia de 60%
                </div>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-700 font-medium">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Vendedor Inteligente 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Ativação simples em 5 minutos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Atendimento e agendamentos no WhatsApp</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <span>Prioridade no suporte</span>
                </li>
              </ul>
            </div>

            <Button
              size="sm"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-extrabold py-5 text-xs rounded-full shadow-md transition-all hover:scale-[1.02]"
              onClick={() => window.open(kiwifySemestral, "_blank", "noopener,noreferrer")}
            >
              Garantir Plano Crescimento
            </Button>
          </div>

          {/* Card 4: Anual (Ancoragem de Preço) */}
          <div className="rounded-2xl bg-zinc-50 border border-emerald-100 p-6 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 hover:scale-[1.03]">
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-semibold text-primary mb-3">
                Anual
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-1">Plano Evolux Pro</h3>
              <p className="text-xs text-zinc-500 mb-5 leading-relaxed min-h-[36px]">
                Tranquilidade total para quem quer escala.
              </p>

              <div className="mb-5 pb-5 border-b border-zinc-200">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-zinc-500 font-semibold">R$</span>
                  <span className="text-3xl font-extrabold text-zinc-900">997</span>
                  <span className="text-xs text-zinc-500">,00</span>
                </div>
                <span className="text-[11px] text-zinc-500 block mt-1">renovação anual • economize R$ 520</span>
              </div>

              <ul className="space-y-2.5 mb-6 text-xs text-zinc-600">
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
              className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 font-bold py-5 text-xs rounded-full transition-all"
              onClick={() => window.open(kiwifyAnual, "_blank", "noopener,noreferrer")}
            >
              Garantir Plano Anual
            </Button>
          </div>
        </div>

        {/* Box de Garantia Incondicional de 7 Dias */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="w-14 h-14 rounded-2xl bg-white border border-emerald-200 flex items-center justify-center shrink-0 text-primary shadow-xs">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold text-zinc-900 mb-1">Garantia Incondicional de 7 Dias</h4>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Teste o VendeAI por 7 dias. Se você entender que ele não é o ideal para a sua loja, basta nos enviar uma mensagem e devolvemos 100% do seu investimento sem burocracia. Risco zero para você.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
