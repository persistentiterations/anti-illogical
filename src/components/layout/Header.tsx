"use client";

import Link from "next/link";
import { LogoMark, Slash } from "@/components/ui/Slash";
import { navigation } from "@/lib/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-narrow">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2" aria-label="Anti-Illogical Home">
            <LogoMark size="xl" />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-text hover:text-near-white transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link 
              href="/stack" 
              className="inline-flex items-center justify-center px-3 py-1.5 text-sm gap-1.5 font-medium rounded-lg text-near-white hover:text-primary-red hover:bg-primary-red/10 border border-transparent transition-all duration-200 focus-visible-ring"
            >
              Explore the Stack
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}