
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function LandingPage() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  if (showIntro) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020308] text-white">
        <div className="absolute inset-0 animate-landing-pulse bg-[radial-gradient(ellipse_at_center,#142d68_0%,#080e24_35%,transparent_75%)] motion-reduce:animate-none" />

        {/* Blocos da abertura */}
        <div
          className="pointer-events-none absolute inset-0 perspective-[600px]"
          aria-hidden="true"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <div
              key={i}
              style={{
                left: `${12 + ((i * 37) % 76)}%`,
                top: `${15 + ((i * 23) % 65)}%`,
                height: `${65 + ((i * 17) % 60)}px`,
                animationDelay: `${-(i % 5)}s`,
              }}
              className="absolute w-[38px] animate-landing-float transform-3d bg-linear-to-b from-[#8495b0] via-[#34435d] to-[#10192b] opacity-0 motion-reduce:animate-none"
            >
              <div className="absolute -top-[25px] h-[25px] w-full origin-bottom rotate-x-90 bg-[#a5b5cc]" />

              <div className="absolute -right-[25px] h-full w-[25px] origin-left rotate-y-90 bg-[#1a2942]" />
            </div>
          ))}
        </div>

        <h1 className="relative z-10 animate-landing-reveal text-[clamp(2.5rem,6vw,5rem)] font-light tracking-[0.15em] motion-reduce:animate-none">
          ByteStore
        </h1>
      </main>
    );
  }

  return (
    <main className="relative flex min-h-screen animate-landing-fade flex-col items-center justify-end overflow-hidden bg-[radial-gradient(ellipse_at_75%_50%,#192b49_0%,#0b101c_40%,#05070b_80%)] px-[8%] pb-12 text-white md:flex-row md:justify-start md:pb-0 motion-reduce:animate-none">

      <div className="relative z-10 text-center md:text-left">
        <h1 className="mb-8 text-[clamp(2.5rem,6vw,6rem)] font-light tracking-[0.12em]">
          ByteStore
        </h1>

        <button
          type="button"
          className="cursor-pointer border border-[#7186a8] px-9 py-4 tracking-widest transition-all duration-300 hover:translate-x-1 hover:border-blue-300 hover:bg-blue-950/50 hover:shadow-[0_0_25px_#34568a] motion-reduce:transition-none"
        >
          Entrar na loja
        </button>
      </div>

      <Image
        src="/images/landing/merchant.png"
        alt="Comerciante de Resident Evil 4"
        width={800}
        height={1000}
        className="absolute right-1/2 bottom-[22%] h-[70vh] w-auto max-w-[95%] translate-x-1/2 object-contain brightness-90 drop-shadow-[0_0_40px_#243d60] md:right-[12%] md:-bottom-[5%] md:h-[95vh] md:translate-x-0"
      />
    </main>
  );
}
