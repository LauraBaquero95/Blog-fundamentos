import { BookOpen, GraduationCap, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5" />
              </div>
              <span>Blog Académico</span>
            </div>
            <p className="text-sm text-slate-400">
              Compartiendo conocimientos sobre administración y gestión empresarial
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-slate-400" />
              <span>Estudiante</span>
            </div>
            <p className="text-sm text-slate-400">
              Nicolás Molina<br />
              Fundamentos de la Administración<br />
              Noviembre 2024
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-white">Temas principales</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>• Antecedentes de la administración</li>
              <li>• Globalización y tendencias</li>
              <li>• Ética empresarial</li>
              <li>• Funciones del administrador</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-slate-400 flex items-center justify-center gap-2">
            Hecho con <Heart className="h-4 w-4 text-red-400 fill-red-400" /> para el aprendizaje
          </p>
        </div>
      </div>
    </footer>
  );
}