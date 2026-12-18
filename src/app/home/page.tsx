import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import GameCard from "../../components/GameCard";
import Categories from "../../components/Categories";
import Footer from "../../components/Footer";
import { JogoCrud } from "../../crud/JogoCrud";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const jogos = (await JogoCrud().getJogos()).slice(0, 3);

  return (
    <div className="bg-byte-bg flex min-h-screen flex-col text-white">
      <Navbar />

      <main className="flow-root flex-1">
        <Hero />

        <Categories />

        <section className="mx-4 my-10 md:mx-10">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-mono text-2xl font-bold md:text-3xl">
              Jogos em <span className="text-byte-orange">destaque</span>
            </h2>

            <Link
              href="/catalogo"
              className="text-byte-blue font-bold transition-colors hover:text-white"
            >
              Ver todos →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jogos.map((jogo) => (
              <GameCard key={jogo.id} jogo={jogo} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
