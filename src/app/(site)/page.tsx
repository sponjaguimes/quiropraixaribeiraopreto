import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Benefits } from "@/components/sections/benefits";
import { Treatments } from "@/components/sections/treatments";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Professional } from "@/components/sections/professional";
import { Videos } from "@/components/sections/videos";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Benefits />
      <Treatments />
      <HowItWorks />
      <Professional />
      <Videos />
      <Testimonials />
      <Faq />
      <Cta />
      <Contact />
    </>
  );
}
