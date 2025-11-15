import { Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ReflectionSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 rounded-2xl"></div>
      
      <div className="relative bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center">
              <Lightbulb className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-slate-800">
              Reflexión personal
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4 text-slate-700">
              <p>
                Después de analizar el material de apoyo y relacionarlo con mi experiencia personal, 
                puedo afirmar que la administración no es un concepto limitado al ámbito empresarial, 
                sino una práctica que aplicamos constantemente en nuestra vida diaria. De una u otra 
                forma, siempre estamos planeando, organizando y tomando decisiones, aunque muchas veces 
                no seamos plenamente conscientes de ello.
              </p>
              
              <p>
                Un ejemplo claro es la manera en que gestionamos nuestro tiempo: al planificar nuestros 
                desplazamientos o establecer horarios para realizar actividades cotidianas, como los 
                momentos en los que tomamos nuestros alimentos, estamos aplicando principios básicos de 
                la administración.
              </p>
              
              <p>
                Me resulta interesante reconocer cómo una práctica tan antigua sigue siendo tan vigente 
                y necesaria en la actualidad, especialmente en un mundo que cambia de forma acelerada y 
                nos exige adaptarnos de manera continua para lograr nuestros objetivos.
              </p>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="relative h-64 md:h-full min-h-[300px] rounded-2xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758873269811-4e62e346b4b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5JTIwcGxhbm5pbmd8ZW58MXx8fHwxNzYzMTI4Mjc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Planificación y estrategia"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-200">
            <p className="text-slate-600 italic">
              ,<br />
              <span className="text-slate-700">Nicolás Molina</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}