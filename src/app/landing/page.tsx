
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";

export default function LandingPage() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (!showIntro) {
      try {
        sessionStorage.setItem("bytestore-intro-vista", "1");
      } catch {
        // A página continua funcionando se o armazenamento estiver indisponível.
      }

      return;
    }

    try {
      if (sessionStorage.getItem("bytestore-intro-vista") === "1") {
        setShowIntro(false);
        return;
      }
    } catch {
      // Continua com a introdução normal.
    }

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, [showIntro]);

  if (showIntro) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#020308] text-white">
        <div className="animate-landing-pulse absolute inset-0 bg-[radial-gradient(ellipse_at_center,#142d68_0%,#080e24_35%,transparent_75%)] motion-reduce:animate-none" />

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
              className="animate-landing-float absolute w-[38px] bg-linear-to-b from-[#8495b0] via-[#34435d] to-[#10192b] opacity-0 transform-3d motion-reduce:animate-none"
            >
              <div className="absolute -top-[25px] h-[25px] w-full origin-bottom rotate-x-90 bg-[#a5b5cc]" />

              <div className="absolute -right-[25px] h-full w-[25px] origin-left rotate-y-90 bg-[#1a2942]" />
            </div>
          ))}
        </div>

        <h1 className="relative z-10 font-mono text-5xl font-bold text-white md:text-8xl">
          Byte<span className="text-byte-blue">Store</span>
          <span className="text-byte-orange">.</span>
        </h1>

        <button
          type="button"
          onClick={() => setShowIntro(false)}
          className="border-byte-border text-byte-muted hover:border-byte-blue absolute right-6 bottom-6 z-20 cursor-pointer rounded-md border px-5 py-2 transition-colors hover:text-white"
        >
          Pular introdução →
        </button>
      </main>
    );
  }

  return (
    <main className="animate-landing-fade bg-byte-bg text-white motion-reduce:animate-none">
      {/* Apresentação */}
      <section className="from-byte-bg via-byte-panel to-byte-bg grid min-h-dvh grid-cols-1 items-center gap-8 overflow-hidden bg-linear-to-br px-6 py-12 md:grid-cols-2 md:px-10 lg:px-20">
        <div className="order-2 max-w-xl text-center md:order-1 md:text-left">
          <h1 className="font-mono text-4xl font-extrabold text-white sm:text-5xl lg:text-7xl">
            Byte<span className="text-byte-blue">Store</span>
            <span className="text-byte-orange">.</span>
          </h1>

          <p className="text-byte-muted mt-6 text-lg">
            Redescubra os clássicos que marcaram gerações e reviva a história dos videogames.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/home"
              className="bg-byte-blue text-byte-bg rounded-md px-6 py-3 font-bold transition-colors hover:bg-sky-300"
            >
              Entrar na loja
            </Link>

            <a
              href="#sobre"
              className="border-byte-blue hover:bg-byte-panel rounded-md border px-6 py-3 font-bold transition-colors"
            >
              Saiba mais
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <Image
            src="https://upload.wikimedia.org/wikipedia/pt/0/03/Super_Mario_Bros._box.png?utm_source=pt.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled"
            alt="Capa do jogo Super Mario Bros."
            width={800}
            height={1000}
            className="h-[36vh] w-auto max-w-full object-contain sm:h-[45vh] md:h-[74vh]"
          />
        </div>
      </section>

      {/* Sobre a loja */}
      <section id="sobre" className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="font-mono text-3xl font-bold md:text-4xl">
          Conheça a <span className="text-byte-blue">ByteStore</span>
        </h2>

        <p className="text-byte-muted mt-6 text-lg leading-relaxed">
          A ByteStore é uma loja de jogos desenvolvida para reunir diferentes
          gerações de jogadores. Nossa proposta é oferecer um espaço onde você
          possa descobrir clássicos e reencontrar jogos que fizeram parte da
          história dos videogames.
        </p>
      </section>

      {/* Produtos oferecidos */}
      <section className="border-byte-border bg-byte-panel border-y px-6 py-16 md:px-16">
        <h2 className="mb-10 text-center font-mono text-3xl font-bold">
          Explore diferentes universos
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="border-byte-border bg-byte-bg rounded-md border p-6">
            <h3 className="text-byte-blue font-mono text-xl font-bold">
              Jogos clássicos
            </h3>

            <p className="text-byte-muted mt-4">
              Relembre títulos que marcaram diferentes gerações e ajudaram a
              construir a história dos videogames.
            </p>
          </div>

          <div className="border-byte-border bg-byte-bg rounded-md border p-6">
            <h3 className="text-byte-blue font-mono text-xl font-bold">
              Nostalgia gamer
            </h3>

            <p className="text-byte-muted mt-4">
              Reviva aventuras inesquecíveis e redescubra os jogos que
              marcaram a sua infância e diferentes épocas dos videogames.
            </p>
          </div>

          <div className="border-byte-border bg-byte-bg rounded-md border p-6">
            <h3 className="text-byte-blue font-mono text-xl font-bold">
              Diferentes categorias
            </h3>

            <p className="text-byte-muted mt-4">
              Encontre jogos de ação, aventura, RPG e outras categorias
              disponíveis em nosso catálogo.
            </p>
          </div>
        </div>
      </section>

      {/* Chamada para ação */}
      <section className="px-6 py-20 text-center">
        <h2 className="font-mono text-3xl font-bold">
          Encontre seu próximo <span className="text-byte-orange">jogo</span>
        </h2>

        <p className="text-byte-muted mt-4">
          Conheça nossa loja e descubra novas experiências.
        </p>

        <Link
          href="/home"
          className="bg-byte-blue text-byte-bg mt-8 inline-block rounded-md px-8 py-3 font-bold transition-colors hover:bg-sky-300"
        >
          Explorar a loja
        </Link>
      </section>

      <Footer />
    </main>
  );
}
