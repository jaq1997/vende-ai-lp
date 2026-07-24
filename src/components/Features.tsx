import { Sparkles, Clock, ShieldCheck, Zap } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Responde exatamente como você",
    description: "Treinado com as informações da sua loja. Fala de forma natural, amigável e focada no fechamento de vendas.",
  },
  {
    icon: Clock,
    title: "Vendedor Inteligente 24/7",
    description: "O cliente manda mensagem às 23h de um domingo e recebe resposta imediata. Você não perde mais vendas por demora.",
  },
  {
    icon: ShieldCheck,
    title: "Você mantém o controle",
    description: "Dúvidas complexas ou negociações especiais são encaminhadas direto para você assumir quando puder.",
  },
  {
    icon: Zap,
    title: "Setup Plug & Play em 5 minutos",
    description: "Sem instalar programas complicados nem saber nada de tecnologia. Cadastre e ative com autonomia total.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-20 lg:py-28 px-4 relative bg-gradient-to-b from-[#070e0a] via-[#0c1c13] to-[#070e0a]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            Por que sua loja precisa do VendeAI?
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto leading-relaxed">
            Feito para quem vende produtos ou serviços e quer um Vendedor Inteligente 24/7 no WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl bg-background/80 border border-primary/20 p-6 transition-all duration-200 hover:border-primary/40 group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};