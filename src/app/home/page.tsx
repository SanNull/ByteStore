import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import GameCard from "../../components/GameCard";
import Categories from "../../components/Categories";
import Footer from "../../components/Footer";
import { jogos } from "../../data/jogos";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />

      <main className="flow-root flex-1">
        <Hero />

        <Categories />

        <section className="mx-4 my-10 md:mx-10">
          <h2 className="mb-6 text-3xl font-bold">Jogos em destaque</h2>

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
