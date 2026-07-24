import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";

const checkoutLink = import.meta.env.VITE_KIWIFY_URL ?? "https://kiwify.com.br";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!nome.trim() || !whatsapp.trim()) {
      toast.error("Preencha nome e WhatsApp para enviar.");
      return;
    }

    if (!supabase) {
      toast.error("Configure as variáveis VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.");
      return;
    }

    setIsSubmitting(true);

    const { error } = await supabase.from("leads_duvidas").insert([
      {
        nome: nome.trim(),
        whatsapp: whatsapp.trim(),
        mensagem: mensagem.trim() || null,
      },
    ]);

    setIsSubmitting(false);

    if (error) {
      toast.error("Não foi possível enviar sua mensagem. Tente novamente.");
      return;
    }

    toast.success("Mensagem enviada com sucesso. Em breve entraremos em contato.");
    setIsOpen(false);
    setNome("");
    setWhatsapp("");
    setMensagem("");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-primary/20">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">VendeAI</span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => scrollToSection("features")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Recursos
          </button>
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Como Funciona
          </button>
          <button
            onClick={() => scrollToSection("footer")}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Contato
          </button>
        </div>

        <div className="flex items-center space-x-3">
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold transition-all duration-300"
            onClick={() => window.open(checkoutLink, "_blank", "noopener,noreferrer")}
          >
            Quero meu assistente
          </Button>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="glass-card border-primary/30 hover:bg-primary/10 rounded-full font-semibold transition-all duration-300"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Falar com a gente
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Falar com a gente</DialogTitle>
                <DialogDescription>
                  Preencha os campos abaixo e enviaremos seu interesse para nossa equipe.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nome</label>
                  <Input
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">WhatsApp</label>
                  <Input
                    value={whatsapp}
                    onChange={(event) => setWhatsapp(event.target.value)}
                    placeholder="(11) 99999-9999"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Mensagem</label>
                  <Textarea
                    value={mensagem}
                    onChange={(event) => setMensagem(event.target.value)}
                    placeholder="Conte um pouco sobre seu negócio"
                    className="min-h-[96px]"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </nav>
  );
};