import { Metadata } from "next";
import Link from "next/link";
import { Slash } from "@/components/ui/Slash";

export const metadata: Metadata = {
  title: "404 - Page Not Found | Anti-Illogical",
  description: "The page you're looking for doesn't exist or has been moved.",
  robots: "noindex, nofollow",
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="text-center max-w-md">
        <div className="text-primary-red text-8xl md:text-9xl font-mono font-bold mb-4" aria-hidden="true">404</div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">Page Not Found</h1>
        <p className="text-muted-text mb-8 max-w-lg mx-auto">
          The page you're looking for doesn't exist or has been moved. This might be a verification boundary issue.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            href="/" 
            className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg bg-primary-red text-near-white hover:bg-dark-red border border-primary-red transition-all duration-200 focus-visible-ring"
          >
            Return Home
          </Link>
          <Link 
            href="/projects" 
            className="inline-flex items-center justify-center px-4 py-2 text-base gap-2 font-medium rounded-lg text-near-white hover:text-primary-red hover:bg-primary-red/10 border border-transparent transition-all duration-200 focus-visible-ring"
          >
            View Projects
          </Link>
        </div>
        <p className="mt-8 text-xs text-muted-text">
          <Slash size="sm" /> Anti-Illogical
        </p>
      </div>
    </div>
  );
}