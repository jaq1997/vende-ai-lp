import { MessageSquare, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer id="footer" className="relative bg-[#050b07] py-12 px-4 text-zinc-400">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-8 border-b border-primary/20">
          <div className="max-w-md">
            <div className="flex items-center space-x-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">VendeAI</span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-card text-zinc-400 font-medium">by Evolux360</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              O VendeAI é um assistente de vendas inteligente desenvolvido pela Evolux360 para responder clientes, tirar dúvidas e fechar vendas no WhatsApp 24h por dia.
            </p>
          </div>

          <div className="flex items-start gap-8 text-xs sm:text-sm">
            <div>
              <h4 className="font-semibold text-white mb-2">Navegação</h4>
              <ul className="space-y-1.5 text-zinc-400">
                <li>
                  <a href="#features" className="hover:text-primary transition-colors">
                    Recursos
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-primary transition-colors">
                    Como Funciona
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-2">Contato</h4>
              <ul className="space-y-1.5 text-zinc-400">
                <li className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>contatoevolux360@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-3">
          <p>© {new Date().getFullYear()} VendeAI by Evolux360. Todos os direitos reservados.</p>
          <p className="text-zinc-600">Transformando seu WhatsApp em uma máquina de vendas.</p>
        </div>
      </div>
    </footer>
  );
};