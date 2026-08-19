import { siteConfig } from "@/data/config";
import { Button } from "@/components/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 z-0 bg-[url('/project4.jpeg')] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      />
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/50 to-[var(--background)]" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6">
          {siteConfig.name}
        </h1>
        
        <p className="font-sans text-xl sm:text-2xl text-[var(--color-brand-gold)] font-medium tracking-widest uppercase mb-8">
          Architecture. Construction. Consultancy.
        </p>
        
        <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-300 mb-12">
          {siteConfig.description}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <Button href="#projects" variant="primary">
            View Our Projects
          </Button>
          <Button href="#contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
