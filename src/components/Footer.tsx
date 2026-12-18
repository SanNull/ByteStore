import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-byte-border bg-byte-panel text-byte-muted border-t px-6 py-10 md:px-8">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div>
          <h2 className="font-mono text-2xl font-extrabold tracking-tight text-white">
            Byte<span className="text-byte-blue">Store</span>
            <span className="text-byte-orange">.</span>
          </h2>

          <p className="mt-3">Sua próxima aventura começa aqui.</p>
        </div>

        <div>
          <h3 className="text-byte-blue mb-4 font-mono font-bold">Navegação</h3>

          <nav aria-label="Navegação do rodapé" className="flex flex-col gap-2">
            <Link
              href="/home"
              className="hover:text-byte-blue transition-colors"
            >
              Início
            </Link>

            <Link
              href="/catalogo"
              className="hover:text-byte-blue transition-colors"
            >
              Catálogo
            </Link>

            <Link
              href="/sobre"
              className="hover:text-byte-blue transition-colors"
            >
              Sobre nós
            </Link>
          </nav>
        </div>

        <div>
          <h3 className="text-byte-blue mb-4 font-mono font-bold">
            Sobre o projeto
          </h3>

          <p>Struct Trainee</p>
          <p>Universidade de Brasília</p>
          <p>2026</p>
        </div>
      </div>

      <div className="border-byte-border mt-8 border-t pt-6 text-center text-sm">
        © 2026 ByteStore — Projeto acadêmico
      </div>
    </footer>
  );
}
