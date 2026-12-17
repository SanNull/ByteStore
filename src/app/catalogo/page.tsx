import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import GameCard from "../../components/GameCard";
import { JogoCrud } from "../../crud/JogoCrud";

export const dynamic = "force-dynamic";

export default async function CatalogoPage() {
  const jogos = await JogoCrud().getJogos();
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />

      <main className="flex-1 px-4 py-10 md:px-10">
        <h1 className="text-4xl font-bold">Catálogo de jogos</h1>

        <p className="mt-3 text-slate-400">
          Explore todos os jogos disponíveis em nossa loja.
        </p>

        <p className="my-6 text-sm text-slate-400">
          {jogos.length} jogos encontrados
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