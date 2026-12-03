import { Hero } from "@/components/sections/Hero";
import { WhatIsIptv } from "@/components/sections/WhatIsIptv";
import { Benefits } from "@/components/sections/Benefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { AppsDevices } from "@/components/sections/AppsDevices";
import { Plans } from "@/components/sections/Plans";
import { FreeTrial } from "@/components/sections/FreeTrial";
import { Referral } from "@/components/sections/Referral";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { InstagramSection } from "@/components/sections/Instagram";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatIsIptv />
      <Benefits />
      <HowItWorks />
      <AppsDevices />
      <Plans />
      <FreeTrial />
      <Referral />
      <FAQ />
      <InstagramSection />
      <Contact />
    </>
  );
}