"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";

export function Logo({ className = "h-16 w-auto", showText = true }: { className?: string, showText?: boolean }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href="/" className="flex items-center gap-2 group">
      {!imgError ? (
        <img 
          src="/logo.jpeg" 
          alt={`${siteConfig.name} Logo`}
          className={`${className} object-contain`}
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border border-[var(--color-brand-gold)] flex items-center justify-center text-[var(--color-brand-gold)] font-serif font-bold text-xl group-hover:bg-[var(--color-brand-gold)] group-hover:text-black transition-colors duration-300">
            BA
          </div>
          {showText && (
            <span className="font-serif font-semibold text-lg tracking-wider hidden sm:block text-white group-hover:text-[var(--color-brand-gold)] transition-colors duration-300">
              {siteConfig.shortName.toUpperCase()}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
