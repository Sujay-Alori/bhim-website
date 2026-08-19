import { Button } from "@/components/Button";

export function FeaturedProject() {
  return (
    <section className="py-24 bg-[var(--color-brand-light)] border-y border-gray-200 dark:border-[var(--color-brand-dark)] dark:bg-[#151515]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Large Image (Spans 8 cols) */}
          <div className="lg:col-span-8 relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/9] overflow-hidden group">
            <img 
              src="/project1.jpeg"
              alt="Featured Project"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>

          {/* Text Content (Spans 4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <h2 className="font-sans text-sm tracking-widest uppercase text-[var(--color-brand-gold)] mb-4">Featured Project</h2>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
              The Grand Residency
            </h3>
            <p className="text-gray-500 dark:text-gray-400 font-sans mb-8">
              A flagship architectural endeavor blending modern minimalism with structural robustnes. This project highlights our core capabilities in design-build delivery and premium material finishing.
            </p>
            <div>
              <Button href="#projects" variant="secondary">
                View Gallery
              </Button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
