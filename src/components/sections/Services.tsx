import { siteConfig } from "@/data/config";

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-[var(--color-brand-black)] border-y border-[var(--color-brand-dark)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-sans text-sm tracking-widest uppercase text-[var(--color-brand-gold)] mb-4">What We Do</h2>
          <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Comprehensive Services
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteConfig.services.map((service, index) => (
            <div 
              key={index} 
              className="group p-8 border border-[var(--color-brand-dark)] bg-[#151515] hover:border-[var(--color-brand-gold)] transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Subtle accent line on hover */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-brand-gold)] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
              
              <div className="font-serif text-4xl text-gray-800 mb-6 group-hover:text-[var(--color-brand-gold)]/20 transition-colors duration-500">
                0{index + 1}
              </div>
              
              <h4 className="font-serif text-xl font-bold text-white mb-4 group-hover:text-[var(--color-brand-gold)] transition-colors duration-300">
                {service.title}
              </h4>
              
              <p className="text-gray-400 font-sans leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
