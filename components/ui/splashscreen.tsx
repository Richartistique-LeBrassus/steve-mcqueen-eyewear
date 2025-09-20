"use client";
import { useState, useEffect } from "react";

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timeout = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = "auto";
    }, 2500);
  
    return () => clearTimeout(timeout);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-neutral-50 flex flex-col gap-1 
      items-center justify-center animate-fade tracking-wider text-black uppercase">      
      <h1 
        className="text-3xl font-semibold 
        opacity-0 animate-fade-in [animation-delay:0.5s]">
        Steve M<span className="lowercase">c</span>Queen
      </h1>
            <h2 
        className="uppercase text-base font-semibold 
        opacity-0 animate-fade-in [animation-delay:0.5s]">
        Eyewear
      </h2>
    </div>
  );
}