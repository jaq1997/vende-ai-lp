import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "Preciso saber programar ou entender de código para usar?",
    answer: "Não! O VendeAI foi desenvolvido para lojistas e comerciantes que buscam praticidade. A ativação é realizada de forma 100% autônoma pelo próprio WhatsApp em menos de 5 minutos.",
  },
  {
    question: "Como funciona a garantia de 7 dias?",
    answer: "É uma garantia incondicional de 7 dias. Você se cadastra, testa o VendeAI na sua loja e, se entender que não é o momento ideal para você, basta nos enviar uma mensagem e devolvemos 100% do seu dinheiro sem burocracia.",
  },
  {
    question: "Ele responde os clientes sozinho de madrugada e nos fins de semana?",
    answer: "Sim! Seu Vendedor Inteligente fica ativo 24 horas por dia, 7 dias por semana. Ele tira dúvidas sobre produtos, preços e serviços mesmo quando você estiver descansando.",
  },
  {
    question: "E se o cliente fizer uma pergunta muito específica ou negociação?",
    answer: "O VendeAI identifica quando a conversa exige um toque humano e pode sinalizar o atendimento para você ou sua equipe assumirem quando puderem.",
  },
  {
    question: "Preciso manter meu computador ligado?",
    answer: "Não. Toda a infraestrutura do VendeAI roda em nuvem com alta disponibilidade. Seu WhatsApp continuará funcionando no automático sem depender do seu computador ficar ligado.",
  },
  {
    question: "Como funciona a renovação dos planos?",
    answer: "Os planos são assinaturas seguras com cobrança recorrente (mensal, trimestral, semestral ou anual). Você tem total controle e pode gerenciar sua assinatura a qualquer momento.",
  },
  {
    question: "Existe limite de mensagens ou atendimentos por mês?",
    answer: "Não. O VendeAI foi desenvolvido para acompanhar o ritmo real do seu balcão. Não cortamos o seu atendimento por contagem de mensagens. O sistema é feito para rodar no automático conforme a demanda comercial da sua loja, sem surpresas.",
  },
];

export const FAQ = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="faq" className="py-20 lg:py-28 px-4 bg-zinc-50 border-b border-emerald-100/60">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary mb-3">
            Dúvidas Frequentes
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 mb-3 tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Tudo o que você precisa saber sobre o VendeAI antes de começar.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-xl border border-emerald-100 bg-white px-5 py-1 text-left shadow-xs transition-all hover:border-primary/40"
            >
              <AccordionTrigger className="text-sm sm:text-base font-bold text-zinc-900 hover:no-underline py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-zinc-600 leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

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
