import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Services } from "@/components/sections/Services";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { AboutBrief } from "@/components/sections/AboutBrief";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FAQ } from "@/components/sections/FAQ";
import { Stats } from "@/components/sections/Stats";
import { ContactBrief } from "@/components/sections/ContactBrief";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      {/* Hero owns id="top" — see src/components/sections/Hero.tsx */}
      <Hero />
      <TrustBar />
      <ProblemSolution />
      {/* Services owns id="services" */}
      <Services />
      <HowItWorks />
      <Testimonials />
      {/* AboutBrief owns id="about" */}
      <AboutBrief />
      {/* ServiceArea owns id="service-area" */}
      <ServiceArea />
      <FAQ />
      <Stats />
      {/* ContactBrief owns id="contact" */}
      <ContactBrief />
      <FinalCTA />
    </>
  );
}
