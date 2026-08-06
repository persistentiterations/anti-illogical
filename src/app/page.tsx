"use client";

import { Hero } from "@/components/home/Hero";
import { TrustStatement } from "@/components/home/TrustStatement";
import { DefenseStrip } from "@/components/home/DefenseStrip";
import { ProblemSection } from "@/components/home/ProblemSection";
import { CoreDistinction } from "@/components/home/CoreDistinction";
import { SelfCertification } from "@/components/home/SelfCertification";
import { EvidencePhilosophy } from "@/components/home/EvidencePhilosophy";
import { FeaturedSystems } from "@/components/home/FeaturedSystems";
import { ResearchTeaser } from "@/components/home/ResearchTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStatement />
      <DefenseStrip />
      <ProblemSection />
      <CoreDistinction />
      <SelfCertification />
      <EvidencePhilosophy />
      <FeaturedSystems />
      <ResearchTeaser />
    </>
  );
}