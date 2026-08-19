import { siteConfig } from "@/data/config";

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="md:w-1/3">
            <h2 className="font-sans text-sm tracking-widest uppercase text-[var(--color-brand-gold)] mb-4">Our Values</h2>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-6">
              Why Choose Us
            </h3>
            <p className="text-gray-500 font-sans">
              We bring technical expertise and creative vision to every project, ensuring results that exceed expectations.
            </p>
          </div>

          <div className="md:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
              {siteConfig.whyChooseUs.map((point, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 rounded-full bg-[var(--color-brand-gold)]/10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[var(--color-brand-gold)]" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-[var(--foreground)] text-lg mb-2">
                      {point}
                    </h4>
                    {/* Placeholder description for the point */}
                    <p className="text-gray-500 text-sm">
                      Delivering excellence through dedication and a commitment to superior architectural standards.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
