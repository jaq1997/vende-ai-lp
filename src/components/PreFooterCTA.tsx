import { Button } from "@/components/ui/button";
import { MessageSquare, PhoneCall } from "lucide-react";

export const PreFooterCTA = () => {
  const scrollToPricing = () => {
    const element = document.getElementById("pricing");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 px-4 bg-zinc-50">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-green-50/60 to-emerald-100/40 border border-emerald-200/60 p-8 sm:p-14 text-center relative overflow-hidden shadow-sm">
          {/* Flutuante Esquerdo - VendeAI Logo */}
          <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 w-20 h-20 rounded-2xl bg-white border border-emerald-100 shadow-md items-center justify-center text-primary animate-float-slow">
            <MessageSquare className="w-10 h-10" />
          </div>

          {/* Flutuante Direito - WhatsApp Logo */}
          <div className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 w-20 h-20 rounded-2xl bg-primary border border-primary/20 shadow-md items-center justify-center text-white animate-float-delayed">
            <PhoneCall className="w-10 h-10" />
          </div>

          {/* Conteúdo Central */}
          <div className="max-w-xl mx-auto relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-zinc-900 mb-3 tracking-tight">
              Transforme conversas em vendas ainda hoje
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 mb-8 leading-relaxed">
              Responda instantaneamente, atenda 24 horas por dia e converta mais clientes a partir de hoje.
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 rounded-full shadow-md text-sm sm:text-base transition-all hover:scale-105"
              onClick={scrollToPricing}
            >
              Quero meu assistente
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
