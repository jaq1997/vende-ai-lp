import { ShoppingBag, UserCheck, Rocket } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    number: "1",
    title: "Faça seu pedido",
    description: "Garanta seu acesso com pagamento seguro na Kiwify e liberação imediata.",
  },
  {
    icon: UserCheck,
    number: "2",
    title: "Setup Plug & Play em 5 minutos",
    description: "Configure sua loja, produtos e regras com autonomia total no seu WhatsApp.",
  },
  {
    icon: Rocket,
    number: "3",
    title: "Vendedor Inteligente 24/7",
    description: "Seu WhatsApp começa a atender, qualificar leads e fechar vendas de forma 100% automática.",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 px-4 bg-[#070e0a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            Como funciona na prática?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Sem complicações técnicas ou instalações pesadas. Ativação rápida e autonomia total.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-xl bg-background/80 border border-primary/20 p-6 text-center relative flex flex-col items-center hover:border-primary/40 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-base flex items-center justify-center mb-4">
                {step.number}
              </div>

              <div className="w-8 h-8 text-primary mb-3 flex items-center justify-center">
                <step.icon className="w-6 h-6" />
              </div>

              <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};