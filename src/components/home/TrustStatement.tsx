"use client";

export function TrustStatement() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="trust-heading">
      <div className="container-narrow">
        <div className="bg-primary-red/10 border border-primary-red/30 rounded-card p-8 md:p-12 text-center">
          <div className="inline-flex items-center gap-2 text-primary-red font-medium text-lg mb-4">
            <span className="text-2xl">⚠</span>
            <span>Every claim on this site carries its verification boundary.</span>
          </div>
          <p className="text-muted-text max-w-2xl mx-auto text-base md:text-lg">
            Each project states whether it is implemented capability or prototype, architecture, specification, working paper, or research concept.
          </p>
          <p className="text-muted-text text-sm mt-4 max-w-xl mx-auto">
            No green checkmark is published without the boundary of what the result does not establish.
          </p>
        </div>
      </div>
    </section>
  );
}
