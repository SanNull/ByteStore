import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function SobrePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <Navbar />

      <main className="flex-1">

        <section className="bg-gradient-to-r from-indigo-950 to-slate-900 px-8 py-24 text-center">
          <h1 className="text-5xl font-bold md:text-6xl">
            Sobre a Game<span className="text-indigo-400">Store</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            Conectando diferentes gerações através dos videogames.
          </p>
        </section>

        <section className="mx-auto max-w-5xl px-8 py-16">
          <h2 className="text-3xl font-bold text-indigo-400">
            Quem somos
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            A GameStore nasceu como um projeto acadêmico desenvolvido
            durante o processo trainee da Struct, na Universidade de
            Brasília. Nossa proposta é criar uma plataforma de jogos
            que reúna títulos clássicos e modernos em um único lugar.
          </p>

          <h2 className="mt-12 text-3xl font-bold text-indigo-400">
            Nossa proposta
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            Buscamos oferecer uma experiência de navegação intuitiva,
            valorizando a história dos videogames e permitindo que
            jogadores descubram novos títulos e revisitem seus favoritos.
          </p>
        </section>

        <section className="bg-slate-900 px-8 py-16 text-center">
          <h2 className="text-3xl font-bold">
            Conheça nosso catálogo
          </h2>

          <p className="mt-4 text-slate-300">
            Descubra diferentes jogos, histórias e universos.
          </p>

          <Link
            href="/catalogo"
            className="mt-8 inline-block rounded-lg bg-indigo-600 px-8 py-3 hover:bg-indigo-500"
          >
            Explorar jogos
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}