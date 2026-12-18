import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import GameCard from "../../components/GameCard";
import { JogoCrud } from "../../crud/JogoCrud";

export const dynamic = "force-dynamic";

export default async function CatalogoPage() {
  const jogos = await JogoCrud().getJogos();

  return (
    <div className="flex min-h-screen flex-col bg-byte-bg text-white">
      <Navbar />

      <main className="flex-1 px-4 py-10 md:px-10">

        <div className="mb-8 border-b border-byte-border pb-6">
          <h1 className="font-mono text-3xl font-bold md:text-4xl">
            Catálogo de <span className="text-byte-blue">jogos</span>
          </h1>

          <p className="mt-3 text-byte-muted">
            Explore todos os jogos disponíveis em nossa loja.
          </p>
        </div>

        <p className="mb-6 font-mono text-sm text-byte-muted">
          <span className="font-bold text-byte-orange">
            {jogos.length}
          </span>{" "}
          jogos encontrados
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {jogos.map((jogo) => (
            <GameCard key={jogo.id} jogo={jogo} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}