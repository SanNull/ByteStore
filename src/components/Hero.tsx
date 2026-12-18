import Link from "next/link";

export default function Hero() {
  return (
    <section className="border-byte-border bg-byte-bg relative isolate mx-4 my-8 flex min-h-[420px] items-center overflow-hidden rounded-xl border p-8 md:mx-10 md:min-h-[460px] md:p-16">
      {/* Imagem de fundo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url('/images/retro-hero.webp')] bg-cover [background-position:right_65%]"
      />
      <div
        aria-hidden="true"
        className="from-byte-bg/95 via-byte-bg/70 to-byte-bg/40 md:via-byte-bg/45 md:to-byte-bg/5 absolute inset-0 -z-10 bg-linear-to-r"
      />
      <div className="max-w-xl">
        <p className="text-byte-blue font-mono text-sm font-bold tracking-widest">
          O UNIVERSO DOS JOGOS
        </p>

        <h1 className="mt-4 font-mono text-4xl leading-tight font-bold text-white md:text-5xl">
          Sua próxima aventura
          <span className="text-byte-orange"> começa aqui.</span>
        </h1>

        <p className="text-byte-muted mt-6 text-lg">
          Reviva os clássicos que marcaram gerações. Descubra novos mundos e
          encontre seus jogos favoritos.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/catalogo"
            className="bg-byte-blue text-byte-bg rounded-md px-6 py-3 font-bold transition hover:-translate-y-1 hover:bg-sky-300"
          >
            ▶ Explorar jogos
          </Link>

          <Link
            href="/sobre"
            className="border-byte-blue hover:bg-byte-panel rounded-md border px-6 py-3 font-bold text-white transition"
          >
            Sobre nós
          </Link>
        </div>
      </div>
    </section>
  );
}