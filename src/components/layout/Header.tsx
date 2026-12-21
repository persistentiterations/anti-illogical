"use client";

import Link from "next/link";
import { LogoMark } from "@/components/ui/Slash";
import { navigation } from "@/lib/navigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-narrow">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 min-h-16 py-3 md:min-h-20 md:py-4">
          <Link href="/" className="order-1 flex shrink-0 items-center gap-2" aria-label="Anti-Illogical Home">
            <LogoMark size="xl" />
          </Link>

          <div className="order-2 flex items-center gap-2 sm:gap-3 xl:order-3">
            <Link
              href="/migration-check"
              className="md:hidden inline-flex items-center justify-center px-2.5 py-1.5 text-sm font-medium rounded-lg text-near-white hover:text-primary-red hover:bg-primary-red/10 border border-transparent transition-all duration-200 focus-visible-ring"
            >
              Migration Check
            </Link>
            <Link
              href="/stack"
              className="inline-flex items-center justify-center px-2.5 sm:px-3 py-1.5 text-sm gap-1.5 font-medium rounded-lg text-near-white hover:text-primary-red hover:bg-primary-red/10 border border-transparent transition-all duration-200 focus-visible-ring"
            >
              Explore the Stack
            </Link>
          </div>

          <nav
            className="order-3 hidden w-full md:flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 xl:order-2 xl:w-auto xl:flex-1 xl:justify-end xl:border-t-0 xl:pt-0 xl:gap-x-5"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] xl:text-sm font-medium text-muted-text hover:text-near-white transition-colors duration-200 whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
