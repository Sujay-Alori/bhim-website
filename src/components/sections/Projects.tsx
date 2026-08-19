import { siteConfig } from "@/data/config";

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="font-sans text-sm tracking-widest uppercase text-[var(--color-brand-gold)] mb-4">Our Portfolio</h2>
            <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--foreground)]">
              Selected Works
            </h3>
          </div>
          <div className="mt-6 md:mt-0">
            <p className="text-gray-500 font-sans max-w-sm">
              Explore our diverse range of projects across architecture, interior design, and construction.
            </p>
          </div>
        </div>

        {/* 
          Using a CSS grid for the masonry/staggered feel. 
          Different spans can be applied if desired, but a simple responsive grid is cleanest. 
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.projects.map((project, index) => {
            // Make some items span 2 columns to create an interesting layout
            const isLarge = index === 0 || index === 5;
            
            return (
              <div 
                key={project.id}
                className={`group relative overflow-hidden bg-gray-100 ${isLarge ? 'md:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-square'} cursor-pointer`}
              >
                {/* Image */}
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-[var(--color-brand-gold)] text-sm tracking-widest uppercase font-sans mb-2">
                      {project.category} {project.location && `— ${project.location}`}
                    </p>
                    <h4 className="text-white font-serif text-2xl font-bold">
                      {project.title}
                    </h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
