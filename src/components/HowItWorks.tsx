import { ShoppingBag, UserCheck, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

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
    title: "Ativação simples em 5 minutos",
    description: "Sem arrastar blocos visuais ou esquemas complicados. Você ensina seu Vendedor em uma conversa rápida.",
  },
  {
    icon: Rocket,
    number: "3",
    title: "Vendedor Inteligente 24/7",
    description: "Seu WhatsApp começa a atender, tirar dúvidas e fechar vendas no piloto automático.",
  },
];

export const HowItWorks = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="how-it-works" className="py-20 lg:py-28 px-4 bg-zinc-50 border-b border-emerald-100/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            Conveniência Total
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-4 tracking-tight">
            Automação sem complicação. Esqueça sistemas difíceis.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            Enquanto ferramentas tradicionais exigem que você passe horas arrastando blocos visuais, configurando webhooks e montando mapas manuais, o VendeAI aprende sobre a sua loja em 5 minutos. Sem esquemas visuais: você treina seu Vendedor Inteligente em uma conversa simples no próprio WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-xl bg-white border border-emerald-100 p-6 text-center relative flex flex-col items-center hover:border-primary/40 shadow-xs transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-base flex items-center justify-center mb-4">
                {step.number}
              </div>

              <div className="w-8 h-8 text-primary mb-3 flex items-center justify-center">
                <step.icon className="w-6 h-6" />
              </div>

              <h3 className="text-base font-bold text-zinc-900 mb-2">{step.title}</h3>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-5 rounded-full shadow-md text-sm transition-all hover:scale-105"
            onClick={scrollToPricing}
          >
            Quero meu assistente ➔
          </Button>
        </div>
      </div>
    </section>
  );
};