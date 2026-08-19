import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-[var(--color-brand-black)] border-t border-[var(--color-brand-dark)] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
              <Logo className="h-24 w-auto" showText={true} />
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              {siteConfig.description}
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-serif text-white tracking-widest uppercase mb-6 text-sm">Navigation</h3>
            <ul className="space-y-4">
              {["Home", "About", "Projects", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-[var(--color-brand-gold)] transition-colors duration-300 text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-white tracking-widest uppercase mb-6 text-sm">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[var(--color-brand-gold)] transition-colors duration-300">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[var(--color-brand-gold)] transition-colors duration-300">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a href={siteConfig.contact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-gold)] transition-colors duration-300">
                  {siteConfig.contact.address}
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-[var(--color-brand-dark)] flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-gold)] transition-colors duration-300">WhatsApp</a>
            <a href={siteConfig.contact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-brand-gold)] transition-colors duration-300">Google Maps</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
