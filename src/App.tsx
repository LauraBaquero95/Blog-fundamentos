import { BlogHeader } from "./components/BlogHeader";
import { BlogHero } from "./components/BlogHero";
import { IntroSection } from "./components/IntroSection";
import { ContentSection } from "./components/ContentSection";
import { ReflectionSection } from "./components/ReflectionSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <BlogHeader />
      <BlogHero />
      <IntroSection />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        <ContentSection
          id="antecedentes"
          title="Antecedentes de la administración"
          image="https://images.unsplash.com/photo-1678038592492-d73c063bb9e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwcHlyYW1pZHMlMjBoaXN0b3J5fGVufDF8fHx8MTc2MzIzMTI5MXww&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="left"
        >
          <p>
            Desde tiempos antiguos las personas han aplicado la administración sin saberlo. 
            Ejemplos como la construcción de las pirámides de Egipto o la Muralla China muestran 
            cómo ya se planificaba, organizaba y controlaba el trabajo. Con el tiempo, pensadores 
            como Adam Smith aportaron ideas clave como la división del trabajo, que aumentó la 
            productividad. Luego, con la Revolución Industrial, la administración se volvió esencial 
            para manejar fábricas, trabajadores y recursos. A partir de ahí, nacieron diferentes 
            teorías que han hecho que la administración evolucione constantemente.
          </p>
        </ContentSection>

        <ContentSection
          id="globalizacion"
          title="Globalización y nuevas tendencias administrativas"
          image="https://images.unsplash.com/photo-1640950497094-33d9fa1b4fef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbG9iYWwlMjBidXNpbmVzcyUyMHdvcmxkfGVufDF8fHx8MTc2MzE3OTk1NHww&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="right"
        >
          <p>
            Hoy el mundo es una aldea global. Las empresas operan en varios países y los gerentes 
            deben adaptarse a mercados internacionales. La diversidad laboral también creció: hombres, 
            mujeres, jóvenes y adultos de distintas culturas trabajan juntos, lo que exige liderazgo 
            y empatía.
          </p>
          <p className="mt-4">
            La tecnología cambió todo, ahora se puede trabajar desde cualquier lugar y las empresas 
            necesitan personas más preparadas. Además, se habla de organizaciones que aprenden, que 
            se adaptan, escuchan y promueven el liderazgo positivo. También está la Administración 
            de la Calidad Total, que busca mejorar continuamente y enfocarse en la satisfacción del cliente.
          </p>
        </ContentSection>

        <ContentSection
          id="etica"
          title="Ética y confianza"
          image="https://images.unsplash.com/photo-1652751207424-6df95a30556f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV0aGljcyUyMGhhbmRzaGFrZXxlbnwxfHx8fDE3NjMxMjEyNTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="left"
        >
          <p>
            En la actualidad la ética se ha vuelto un tema crucial. Actuar con honestidad, respeto y 
            responsabilidad es lo que da confianza y credibilidad a las empresas. Las universidades 
            fomentan estos valores porque un buen profesional no solo debe saber, sino actuar correctamente. 
            En las empresas, una cultura ética mejora el ambiente laboral y fortalece la reputación. 
            En resumen, la ética es la base para construir relaciones sanas y sostenibles dentro y 
            fuera de la organización.
          </p>
        </ContentSection>

        <ContentSection
          id="generalidades"
          title="Generalidades e importancia de la administración"
          image="https://images.unsplash.com/photo-1758630737900-a28682c5aa69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMG9mZmljZXxlbnwxfHx8fDE3NjMyMDM5OTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="right"
        >
          <p>
            La administración está en todo lugar donde haya personas trabajando por una meta común. 
            Su objetivo es aprovechar al máximo los recursos humanos, materiales y financieros para 
            lograr resultados. Es fundamental en cualquier organización, grande o pequeña, ya que 
            mejora la productividad, impulsa la economía y ayuda a que las empresas sean más eficientes. 
            En palabras simples, administrar bien es lograr resultados con orden, eficiencia y sentido humano.
          </p>
        </ContentSection>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 border border-slate-200">
          <h2 className="text-slate-800 mb-8">Características de la administración</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200">
              <h3 className="text-slate-700 mb-3">Universalidad</h3>
              <p className="text-slate-600">Se aplica en todo tipo de organizaciones</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
              <h3 className="text-blue-700 mb-3">Especificidad</h3>
              <p className="text-slate-600">Su importancia crece según el tamaño de la empresa</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200">
              <h3 className="text-slate-700 mb-3">Unidad temporal</h3>
              <p className="text-slate-600">Es un proceso continuo</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
              <h3 className="text-blue-700 mb-3">Unidad jerárquica</h3>
              <p className="text-slate-600">Involucra a todos los niveles</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200">
              <h3 className="text-slate-700 mb-3">Flexibilidad</h3>
              <p className="text-slate-600">Se adapta a las necesidades de cada organización</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-700 to-slate-800 rounded-3xl shadow-2xl p-8 md:p-12 text-white">
          <h2 className="text-white mb-8">La administración como ciencia, técnica y arte</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🔬</span>
              </div>
              <h3 className="text-white mb-3">Ciencia</h3>
              <p className="text-slate-300">Se basa en conocimientos y teorías</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">⚙️</span>
              </div>
              <h3 className="text-white mb-3">Técnica</h3>
              <p className="text-slate-300">Aplica métodos y reglas prácticas</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl">🎨</span>
              </div>
              <h3 className="text-white mb-3">Arte</h3>
              <p className="text-slate-300">Usa creatividad e intuición para decidir</p>
            </div>
          </div>
        </div>

        <ContentSection
          id="administrador"
          title="El administrador y sus responsabilidades"
          image="https://images.unsplash.com/photo-1546283956-05c0bafb7e73?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWFkZXJzaGlwJTIwbWFuYWdlbWVudHxlbnwxfHx8fDE3NjMxMzY4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="left"
        >
          <p>
            El administrador coordina, organiza y dirige el trabajo de los demás. Existen tres niveles: 
            alta gerencia, que define estrategias y políticas; gerencia media, que conecta las decisiones 
            con la ejecución; y supervisión o primera línea, que guía al personal directamente. Su reto 
            principal es lograr eficacia, que es cumplir las metas, y eficiencia, que es usar bien los recursos.
          </p>
        </ContentSection>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 border border-slate-200">
          <h2 className="text-slate-800 mb-8">Funciones del administrador</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-slate-600">📋</span>
              </div>
              <div>
                <h3 className="text-slate-700 mb-2">Planeación</h3>
                <p className="text-slate-600">Definir metas y estrategias</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600">🏗️</span>
              </div>
              <div>
                <h3 className="text-blue-700 mb-2">Organización</h3>
                <p className="text-slate-600">Asignar tareas y responsabilidades</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-slate-600">🎯</span>
              </div>
              <div>
                <h3 className="text-slate-700 mb-2">Dirección</h3>
                <p className="text-slate-600">Motivar y guiar al equipo</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600">📊</span>
              </div>
              <div>
                <h3 className="text-blue-700 mb-2">Control</h3>
                <p className="text-slate-600">Verificar que todo salga como se planeó</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-slate-600">🤝</span>
              </div>
              <div>
                <h3 className="text-slate-700 mb-2">Coordinación</h3>
                <p className="text-slate-600">Asegurar que los esfuerzos apunten al mismo objetivo</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12 border border-slate-200">
          <h2 className="text-slate-800 mb-8">Habilidades de los administradores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl">
              <div className="w-16 h-16 bg-slate-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">
                🛠️
              </div>
              <h3 className="text-slate-700 mb-3">Técnicas</h3>
              <p className="text-slate-600">Dominar su área de trabajo</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">
                💬
              </div>
              <h3 className="text-blue-700 mb-3">Humanas</h3>
              <p className="text-slate-600">Saber tratar bien a la gente y comunicarse</p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl">
              <div className="w-16 h-16 bg-slate-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl">
                🧠
              </div>
              <h3 className="text-slate-700 mb-3">Conceptuales</h3>
              <p className="text-slate-600">Entender la empresa como un todo</p>
            </div>
          </div>
          <p className="mt-8 text-slate-600 text-center">
            También debe saber resolver problemas, manejar el tiempo, establecer metas y liderar equipos. 
            En las empresas pequeñas, el gerente suele ser más multitarea e informal, mientras que en 
            las grandes hay más estructura y formalidad.
          </p>
        </div>

        <ContentSection
          id="empresa"
          title="Concepto, estructura y clasificación de la empresa"
          image="https://images.unsplash.com/photo-1641760378661-6f290a50a62d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidWlsZGluZyUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NjMyMzEyOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="right"
        >
          <p>
            La empresa busca satisfacer necesidades y generar beneficios. Está compuesta por recursos 
            humanos, financieros, materiales y tecnológicos organizados para cumplir objetivos. Sus 
            principales áreas son mercadeo, producción, recursos humanos y finanzas.
          </p>
          <p className="mt-4">
            Se puede clasificar según su actividad (industrial, comercial o de servicios), por el origen 
            del capital (públicas o privadas), por su tamaño (pequeñas, medianas o grandes) o por su 
            forma legal (sociedades anónimas, limitadas, cooperativas, etc.). Las pymes cumplen un papel 
            muy importante al generar empleo y fortalecer el desarrollo local.
          </p>
        </ContentSection>

        <ContentSection
          id="etica-empresarial"
          title="Ética empresarial"
          image="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzYzMTc5OTk1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          imagePosition="left"
        >
          <p>
            La ética empresarial se basa en valores, principios y normas que orientan las decisiones 
            dentro de una organización. Existen distintos niveles: social, grupal, interno y personal. 
            Además, influyen factores como la cultura, las leyes y los valores individuales. Las empresas 
            pueden promover la ética con códigos de conducta, comités, capacitaciones y reconocimientos. 
            Ejemplos como Cemex, Grupo Bimbo o Soparind-Bongrain muestran que actuar con ética también 
            es parte del éxito.
          </p>
          <p className="mt-4">
            En conclusión, una empresa ética no solo cumple la ley, sino que actúa con justicia, 
            responsabilidad y respeto, ganando la confianza de su gente y la sociedad.
          </p>
        </ContentSection>

        <ReflectionSection />
      </main>

      <Footer />
    </div>
  );
}