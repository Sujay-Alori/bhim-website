import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--foreground)] mb-8">
              Designing Spaces.<br />
              <span className="text-[var(--color-brand-gold)]">Building Possibilities.</span>
            </h2>
            
            <div className="space-y-6 text-gray-400 font-sans text-lg">
              <p>
                Bhim Architects Construction & Consultancy is a premium firm dedicated to creating thoughtful, functional, and aesthetically striking spaces.
              </p>
              <p>
                We bridge the gap between visionary architectural design and flawless construction execution, providing end-to-end consultancy for projects of all scales.
              </p>
              <p>
                Our philosophy is rooted in precision, quality, and a deep understanding of our clients' needs, ensuring that every project we deliver is a true reflection of professional excellence.
              </p>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none">
            {/* Using a local project image as a dummy picture */}
            <div className="absolute inset-0 bg-gray-800 rounded-sm overflow-hidden">
              <img 
                src="/project3.jpeg" 
                alt="About Bhim Architects"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-[var(--color-brand-gold)] z-[-1]" />
            <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-[var(--color-brand-gold)] z-[-1]" />
          </div>

        </div>
      </div>
    </section>
  );
}
