import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ContentSectionProps {
  id: string;
  title: string;
  image: string;
  imagePosition: "left" | "right";
  children: React.ReactNode;
}

export function ContentSection({ id, title, image, imagePosition, children }: ContentSectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-slate-200 ${
        imagePosition === "left" ? "md:grid md:grid-cols-2" : "md:grid md:grid-cols-2"
      }`}>
        {imagePosition === "left" && (
          <div className="relative h-64 md:h-auto">
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/10 to-slate-900/20"></div>
          </div>
        )}
        
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-slate-800 mb-6">{title}</h2>
          <div className="space-y-4 text-slate-700">
            {children}
          </div>
        </div>
        
        {imagePosition === "right" && (
          <div className="relative h-64 md:h-auto order-first md:order-last">
            <ImageWithFallback
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/10 to-slate-900/20"></div>
          </div>
        )}
      </div>
    </section>
  );
}