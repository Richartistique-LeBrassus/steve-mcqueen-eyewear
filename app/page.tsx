"use client"; 
import { useEffect, useState } from "react";
import HomeSection from "@/components/HomeSection";
import MenWomen from "@/components/MenWomen";
import SplashScreen from "@/components/ui/splashscreen";

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="scrollbar-hide relative">
      {showSplash && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-white">
          <SplashScreen />
        </div>
      )}

      <div
        className={`flex flex-col items-center justify-top min-h-screen overflow-x-hidden gap-3 ${
          showSplash ? "opacity-0" : "opacity-100 transition-opacity duration-500 ease-out"
        }`}
      >
        <HomeSection />
        <MenWomen />
      </div>
    </div>
  );
}