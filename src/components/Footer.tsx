import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 px-8 py-10 text-slate-400">

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Game<span className="text-indigo-400">Store</span>
          </h2>

          <p className="mt-3">
            Sua próxima aventura começa aqui.
          </p>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">
            Navegação
          </h3>

          <nav className="flex flex-col gap-2">
            <Link href="/home" className="hover:text-white">
              Início
            </Link>

            <Link href="/catalogo" className="hover:text-white">
              Catálogo
            </Link>

            <Link href="/sobre" className="hover:text-white">
              Sobre nós
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">
            Sobre o projeto
          </h3>

          <p>Struct Trainee</p>
          <p>Universidade de Brasília</p>
          <p>2026</p>
        </div>

      </div>

      <div className="mt-8 border-t border-slate-800 pt-6 text-center text-sm">
        © 2026 ByteStore — Projeto acadêmico
      </div>

    </footer>
  );
}