import { MessageSquare, Send, Type } from "lucide-react";

const steps = [
  {
    icon: Send,
    number: "01",
    title: "Garanta seu acesso",
    description: "Compre e receba o link de configuração na hora.",
  },
  {
    icon: MessageSquare,
    number: "02",
    title: "Configure pelo WhatsApp",
    description: "Responda algumas perguntas sobre sua loja. Nome, produtos e regras de atendimento prontos em minutos.",
  },
  {
    icon: Type,
    number: "03",
    title: "Comece a vender",
    description: "Seu assistente já está ativo, respondendo e qualificando leads no seu número.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24 px-4 bg-gradient-hero">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Como funciona?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Do pagamento à primeira venda automática, em poucos minutos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {steps.map((step, index) => (
            <div key={index} className="h-full">
              <div className="glass-card rounded-2xl p-8 text-center hover:bg-primary/5 transition-all duration-300 hover:scale-[1.01] border border-primary/20 h-full flex flex-col">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 text-primary font-bold text-xl mb-6">
                  {step.number}
                </div>

                <div className="w-12 h-12 mx-auto mb-6 text-primary">
                  <step.icon className="w-full h-full" />
                </div>

                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};