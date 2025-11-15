import { Menu } from "lucide-react";
import { Button } from "./ui/button";

export function BlogHeader() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl">📚</span>
            </div>
            <span className="text-slate-800">Blog Académico</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("antecedentes")}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Antecedentes
            </button>
            <button
              onClick={() => scrollToSection("globalizacion")}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Globalización
            </button>
            <button
              onClick={() => scrollToSection("etica")}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              Ética
            </button>
            <button
              onClick={() => scrollToSection("administrador")}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              El Administrador
            </button>
            <button
              onClick={() => scrollToSection("empresa")}
              className="text-slate-600 hover:text-slate-900 transition-colors"
            >
              La Empresa
            </button>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </nav>
    </header>
  );
}