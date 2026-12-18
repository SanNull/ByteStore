import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Link from "next/link";

export default function SobrePage() {
  return (
    <div className="flex min-h-screen flex-col bg-byte-bg text-white">
      <Navbar />

      <main className="flex-1">

        {/* Apresentação */}
        <section className="border-b border-byte-border bg-linear-to-br from-byte-panel to-byte-bg px-6 py-20 text-center">
          <h1 className="font-mono text-4xl font-bold md:text-6xl">
            Sobre a Byte<span className="text-byte-blue">Store</span>
            <span className="text-byte-orange">.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-byte-muted">
            Conectando diferentes gerações através dos videogames.
          </p>
        </section>

        {/* Informações sobre o projeto */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-16 md:grid-cols-2">

          <div className="rounded-lg border border-byte-border bg-byte-panel p-8">
            <span className="text-4xl">🎮</span>

            <h2 className="mt-4 font-mono text-2xl font-bold text-byte-blue">
              Quem somos
            </h2>

            <p className="mt-4 leading-relaxed text-byte-muted">
              A ByteStore nasceu como um projeto acadêmico desenvolvido
              durante o processo trainee da Struct, na Universidade de
              Brasília. Nossa proposta é criar uma plataforma de jogos
              que reúna títulos clássicos e modernos em um único lugar.
            </p>
          </div>

          <div className="rounded-lg border border-byte-border bg-byte-panel p-8">
            <span className="text-4xl">🕹️</span>

            <h2 className="mt-4 font-mono text-2xl font-bold text-byte-blue">
              Nossa proposta
            </h2>

            <p className="mt-4 leading-relaxed text-byte-muted">
              Buscamos oferecer uma experiência de navegação intuitiva,
              valorizando a história dos videogames e permitindo que
              jogadores descubram novos títulos e revisitem seus favoritos.
            </p>
          </div>

        </section>

        {/* Acesso ao catálogo */}
        <section className="border-t border-byte-border bg-byte-panel px-6 py-16 text-center">

          <h2 className="font-mono text-3xl font-bold">
            Conheça nosso <span className="text-byte-orange">catálogo</span>
          </h2>

          <p className="mt-4 text-byte-muted">
            Descubra diferentes jogos, histórias e universos.
          </p>

          <Link
            href="/catalogo"
            className="mt-8 inline-block rounded-md bg-byte-blue px-8 py-3 font-bold text-byte-bg transition-colors hover:bg-sky-300"
          >
            Explorar jogos →
          </Link>

        </section>

      </main>

      <Footer />
    </div>
  );
}