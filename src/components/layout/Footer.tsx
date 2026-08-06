"use client";

import Link from "next/link";
import { LogoMark, Slash } from "@/components/ui/Slash";
import { footerLinks } from "@/lib/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-raised-dark/50">
      <div className="container-narrow py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Anti-Illogical Home">
              <LogoMark size="xl" />
            </Link>
            <p className="text-muted-text text-sm leading-relaxed max-w-xs">
              Anti-Illogical develops research, tools, and architectures for AI reasoning integrity, zero-trust model intake, behavioral monitoring, continuity, authentication, verification, and containment.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-near-white mb-4">Projects</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.projects.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-text hover:text-near-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-near-white mb-4">Resources</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-text hover:text-near-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-near-white mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-text hover:text-near-white transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-text text-sm">
            © {currentYear} Anti-Illogical. All rights reserved.
          </p>
          <p className="text-muted-text text-sm max-w-2xl text-center md:text-right">
            Anti-Illogical includes experimental research, prototypes, specifications, and developing software. Capability labels indicate maturity and should not be interpreted as independent certification.
          </p>
        </div>
      </div>
    </footer>
  );
}