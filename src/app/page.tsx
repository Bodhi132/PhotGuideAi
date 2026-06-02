"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeatureStack from "@/components/FeatureStack";
import OnboardingSteps from "@/components/OnboardingSteps";
import Footer from "@/components/Footer";
import CameraViewport from "@/components/CameraViewport";

export default function Home() {
  const [isCameraActive, setIsCameraActive] = useState(false);

  if (isCameraActive) {
    return <CameraViewport />;
  }

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* Pass the toggle function down to the HeroSection (you'll need to modify HeroSection slightly to accept it) */}
        <HeroSection onLaunch={() => setIsCameraActive(true)} />

        {/* Section Divider */}
        <div className="mx-auto w-full max-w-xl px-5">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <FeatureStack />

        {/* Section Divider */}
        <div className="mx-auto w-full max-w-xl px-5">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        </div>

        <OnboardingSteps />
      </main>

      <Footer />
    </>
  );
}
