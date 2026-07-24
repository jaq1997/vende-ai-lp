import { Bot, Clock, Shield, Smartphone } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Responde como você",
    description: "Aprende o tom da sua loja e responde os clientes com naturalidade, sem parecer um robô genérico.",
  },
  {
    icon: Clock,
    title: "Nunca perde uma venda",
    description: "Responde na hora, mesmo de madrugada. Enquanto você dorme, ele já está qualificando o próximo lead.",
  },
  {
    icon: Shield,
    title: "Revisão humana quando importa",
    description: "Casos mais delicados são sinalizados pra você revisar. A IA não decide sozinha o que exige seu toque.",
  },
  {
    icon: Smartphone,
    title: "Zero código, zero complicação",
    description: "Você configura tudo respondendo perguntas no próprio WhatsApp. Sem instalar nada, sem aprender a programar.",
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Por que seu WhatsApp precisa de uma IA?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Desenvolvido para lojistas que não têm tempo de responder tudo na hora — sem perder o tom da sua marca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 transition-all duration-300 hover:scale-[1.01] hover:bg-primary/5 group border border-primary/20 hover:border-primary/40"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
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