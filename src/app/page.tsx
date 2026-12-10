"use client";

import { useRef } from "react";
import { MotionConfig } from "motion/react";
import { Nav } from "@/components/ghuri/Nav";
import { Hero } from "@/components/ghuri/Hero";
import { InvoiceDemo } from "@/components/ghuri/InvoiceDemo";
import { Currency } from "@/components/ghuri/Currency";
import { TaxPot } from "@/components/ghuri/TaxPot";
import { PhoneTour } from "@/components/ghuri/PhoneTour";
import { StickerWall } from "@/components/ghuri/StickerWall";
import { Pricing } from "@/components/ghuri/Pricing";
import { Faq } from "@/components/ghuri/Faq";
import { Footer } from "@/components/ghuri/Footer";
import { GhuriString } from "@/components/ghuri/GhuriString";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={rootRef} className="relative min-h-screen overflow-x-clip">
        <Nav />
        <main id="main">
          <Hero />
          <InvoiceDemo />
          <Currency />
          <TaxPot />
          <PhoneTour />
          <StickerWall />
          <Pricing />
          <Faq />
        </main>
        <Footer />
        <GhuriString rootRef={rootRef} />
      </div>
    </MotionConfig>
  );
}
