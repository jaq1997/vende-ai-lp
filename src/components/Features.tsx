import { MessageSquareText, Clock, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageSquareText,
    title: "Responde exatamente como você",
    description: "Treinado com as informações do seu negócio. Fala de forma natural, amigável e focada em ajudar seu cliente.",
  },
  {
    icon: Clock,
    title: "Vendedor Inteligente 24/7",
    description: "O cliente manda mensagem às 23h de um domingo e recebe resposta imediata. Você não perde mais vendas por demora.",
  },
  {
    icon: ShieldCheck,
    title: "Você mantém o controle",
    description: "Dúvidas complexas ou negociações especiais são encaminhadas direto para você ou sua equipe assumirem.",
  },
  {
    icon: Zap,
    title: "Pronto para usar em 5 minutos",
    description: "Sem instalar programas complicados nem saber nada de tecnologia. Cadastre e ative com facilidade total.",
  },
];

export const Features = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="features" className="py-20 lg:py-28 px-4 bg-white border-b border-emerald-100/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            Benefícios
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 mb-3 tracking-tight">
            Por que seu negócio precisa do VendeAI?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Feito para quem vende produtos, serviços ou atende clientes e quer um Vendedor Inteligente 24/7 no WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl bg-zinc-50 border border-emerald-100 p-6 transition-all duration-200 hover:border-primary/40 hover:bg-emerald-50/30 group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white text-primary transition-colors">
                  <feature.icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 mb-1.5 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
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