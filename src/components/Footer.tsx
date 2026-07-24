import { MessageSquare, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="relative py-16 border-t border-primary">
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shadow-elegant">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">VendeAI</span>
            </div>
            <p className="text-slate-300 mb-4">
              Assistente de vendas com IA que organiza seu WhatsApp e vende por você.
            </p>
          </div>

          <div>
          <h3 className="text-white font-semibold mb-4">Contato</h3>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              contatoevolux360@gmail.com
            </li>
          </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-gray-400 text-sm">
          © 2026 VendeAI. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};