"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "../../components/Footer";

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

        <h1 className="relative z-10 text-5xl font-bold text-white md:text-8xl">
          Game<span className="text-indigo-400">Store</span>
        </h1>
      </main>
    );
  }

  return (
    <main className="animate-landing-fade bg-slate-950 text-white motion-reduce:animate-none">

      {/* Apresentação */}
      <section className="relative flex min-h-screen flex-col items-center justify-end overflow-hidden bg-gradient-to-r from-slate-950 to-indigo-950 px-8 pb-12 md:flex-row md:justify-start md:px-20 md:pb-0">

        <div className="relative z-10 max-w-xl text-center md:text-left">
          <h1 className="text-5xl font-bold text-white md:text-7xl">
            Game<span className="text-indigo-400">Store</span>
          </h1>

          <p className="mt-6 text-lg text-slate-300">
            Dos clássicos que marcaram gerações aos jogos da atualidade.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/home"
              className="rounded-lg bg-indigo-600 px-6 py-3 hover:bg-indigo-500"
            >
              Entrar na loja
            </Link>

            <a
              href="#sobre"
              className="rounded-lg border border-indigo-400 px-6 py-3 hover:bg-indigo-900"
            >
              Conheça a GameStore
            </a>
          </div>
        </div>

        <Image
          src="/images/landing/merchant.png"
          alt="Comerciante de Resident Evil 4"
          width={800}
          height={1000}
          className="absolute right-1/2 bottom-[35%] h-[55vh] w-auto max-w-[90%] translate-x-1/2 object-contain md:right-[8%] md:bottom-0 md:h-[85vh] md:translate-x-0"
        />
      </section>

      {/* Sobre a loja */}
      <section
        id="sobre"
        className="mx-auto max-w-5xl px-8 py-20 text-center"
      >
        <h2 className="text-3xl font-bold text-indigo-400 md:text-4xl">
          Conheça a GameStore
        </h2>

        <p className="mt-6 text-lg leading-relaxed text-slate-300">
          A GameStore é uma loja de jogos desenvolvida para reunir
          diferentes gerações de jogadores. Nossa proposta é oferecer
          um espaço onde você possa descobrir novos títulos e
          reencontrar jogos que fizeram parte da história dos
          videogames.
        </p>
      </section>

      {/* Produtos oferecidos */}
      <section className="bg-slate-900 px-8 py-16 md:px-16">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Explore diferentes universos
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-xl font-bold text-indigo-400">
              Jogos clássicos
            </h3>

            <p className="mt-4 text-slate-300">
              Relembre títulos que marcaram diferentes gerações
              e ajudaram a construir a história dos videogames.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-xl font-bold text-indigo-400">
              Jogos modernos
            </h3>

            <p className="mt-4 text-slate-300">
              Explore novos mundos, histórias e experiências
              em jogos de diferentes gêneros.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-6">
            <h3 className="text-xl font-bold text-indigo-400">
              Diferentes categorias
            </h3>

            <p className="mt-4 text-slate-300">
              Encontre jogos de ação, aventura, RPG e outras
              categorias disponíveis em nosso catálogo.
            </p>
          </div>

        </div>
      </section>

      {/* Chamada para ação */}
      <section className="px-8 py-20 text-center">
        <h2 className="text-3xl font-bold">
          Encontre seu próximo jogo
        </h2>

        <p className="mt-4 text-slate-300">
          Conheça nossa loja e descubra novas experiências.
        </p>

        <Link
          href="/home"
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3 hover:bg-indigo-500"
        >
          Explorar a loja
        </Link>
      </section>

      <Footer />
    </main>
  );
}