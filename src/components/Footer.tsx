import { useState } from "react";
import { MessageSquare, Instagram, Globe } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export const Footer = () => {
  const [activeModal, setActiveModal] = useState<"terms" | "privacy" | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="footer" className="bg-zinc-900 text-zinc-300 py-16 px-4 border-t border-zinc-800">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Coluna 1: Marca & Descrição */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
              <MessageSquare className="w-4 h-4" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">VendeAI</span>
          </div>

          <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
            O VendeAI é um Vendedor Inteligente desenvolvido pela <strong>Evolux360</strong> para responder clientes, tirar dúvidas de serviços e fechar vendas no WhatsApp 24h por dia.
          </p>

          {/* Redes Sociais Oficiais da Evolux360 */}
          <div className="flex items-center space-x-4 pt-2">
            <a
              href="https://www.instagram.com/souevolux360"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-primary transition-colors"
              aria-label="Instagram Evolux360"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://evolux360.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-primary transition-colors"
              aria-label="Website Evolux360"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Coluna 2: PRODUTO */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Produto</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
            <li>
              <button
                onClick={() => scrollToSection("features")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Recursos
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Como Funciona
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("pricing")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Planos & Preços
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("faq")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Perguntas Frequentes
              </button>
            </li>
          </ul>
        </div>

        {/* Coluna 3: LEGAL */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Legal</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
            <li>
              <button
                onClick={() => setActiveModal("terms")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Termos de Uso
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveModal("privacy")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Políticas de Privacidade
              </button>
            </li>
            <li>
              <button
                onClick={() => scrollToSection("pricing")}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                Garantia de 7 Dias
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-12 mt-12 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
        <span>© {new Date().getFullYear()} VendeAI por Evolux360. Todos os direitos reservados.</span>
        <span>Atendimento e vendas no WhatsApp de forma inteligente.</span>
      </div>

      {/* Modal Termos de Uso */}
      <Dialog open={activeModal === "terms"} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="max-w-lg bg-zinc-900 text-white border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">Termos de Uso</DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Ao utilizar o serviço VendeAI desenvolvido pela Evolux360, você concorda com nossos termos de prestação de serviços de atendimento inteligente para WhatsApp.
            </DialogDescription>
          </DialogHeader>
          <div className="text-xs text-zinc-300 space-y-3 max-h-60 overflow-y-auto pr-2 leading-relaxed">
            <p>
              1. <strong>Uso do Serviço:</strong> O VendeAI é uma ferramenta para automação e qualificação de atendimento ao cliente via WhatsApp.
            </p>
            <p>
              2. <strong>Garantia:</strong> Garantimos 7 dias incondicionais para teste do produto a partir da confirmação do pedido.
            </p>
            <p>
              3. <strong>Cancelamento:</strong> Você pode cancelar sua assinatura a qualquer momento através do seu painel na Kiwify ou entrando em contato com nosso suporte.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Política de Privacidade */}
      <Dialog open={activeModal === "privacy"} onOpenChange={() => setActiveModal(null)}>
        <DialogContent className="max-w-lg bg-zinc-900 text-white border-zinc-800">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">Políticas de Privacidade</DialogTitle>
            <DialogDescription className="text-xs text-zinc-400">
              Sua privacidade e a segurança dos dados da sua empresa são prioridade absoluta na Evolux360.
            </DialogDescription>
          </DialogHeader>
          <div className="text-xs text-zinc-300 space-y-3 max-h-60 overflow-y-auto pr-2 leading-relaxed">
            <p>
              1. <strong>Proteção de Dados:</strong> Não armazenamos nem vendemos dados pessoais de seus clientes a terceiros.
            </p>
            <p>
              2. <strong>Segurança:</strong> As informações cadastradas para o seu Vendedor Inteligente são criptografadas e utilizadas exclusivamente para operar suas automações de atendimento no WhatsApp.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </footer>
  );
};