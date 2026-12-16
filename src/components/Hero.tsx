import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-4 my-8 rounded-2xl bg-gradient-to-r from-indigo-950 to-slate-900 p-8 md:mx-10 md:p-16">
      <div className="max-w-2xl">
        <p className="font-bold text-indigo-400">O UNIVERSO DOS JOGOS</p>

        <h1 className="mt-4 text-4xl font-bold md:text-6xl">
          Sua próxima aventura começa aqui.
        </h1>

        <p className="mt-6 text-lg text-slate-300">
          Descubra novos mundos, explore grandes títulos e encontre seus jogos
          favoritos.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/catalogo"
            className="rounded-lg bg-indigo-600 px-6 py-3 hover:bg-indigo-500"
          >
            Explorar jogos
          </Link>

          <Link
            href="/sobre"
            className="rounded-lg border border-indigo-400 px-6 py-3 hover:bg-indigo-900"
          >
            Sobre nós
          </Link>
        </div>
      </div>
    </section>
  );
}
