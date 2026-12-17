import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-slate-900 px-8 py-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/home" className="text-2xl font-bold">
          Game<span className="text-indigo-400">Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/home">Início</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/sobre">Sobre nós</Link>
        </nav>

        <Link
          href="/login"
          className="rounded-lg bg-indigo-600 px-5 py-2 hover:bg-indigo-500"
        >
          Entrar
        </Link>
      </div>
    </header>
  );
}
