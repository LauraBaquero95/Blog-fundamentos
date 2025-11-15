import { BookOpen } from "lucide-react";

export function IntroSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-700 to-slate-800 p-6">
          <div className="flex items-center gap-3 text-white">
            <BookOpen className="h-6 w-6" />
            <h2 className="text-white">Introducción</h2>
          </div>
        </div>
        
        <div className="p-8 md:p-10">
          <p className="text-slate-700 leading-relaxed">
            La administración es una disciplina esencial para el éxito de cualquier organización. 
            En este blog encontrarás explicaciones claras sobre los conceptos básicos y principios 
            de la administración, guiados por las ideas de destacados autores en el área. El objetivo 
            es facilitar la comprensión y aplicación práctica de los fundamentos administrativos en 
            diferentes contextos profesionales y académicos.
          </p>
        </div>
      </div>
    </section>
  );
}
