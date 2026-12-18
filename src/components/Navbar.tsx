
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCart } from "./CartProvider";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const { itens, abrirCarrinho } = useCart();
  const { data: session, status } = useSession();

  return (
    <header className="border-byte-border bg-byte-panel border-b px-6 py-4 text-white md:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Logotipo */}
        <Link
          href="/home"
          className="font-mono text-2xl font-extrabold tracking-tight"
        >
          Byte<span className="text-byte-blue">Store</span>
          <span className="text-byte-orange">.</span>
        </Link>

        {/* Navegação */}
        <nav className="flex flex-wrap items-center gap-6 text-sm font-bold md:gap-8">
          <Link href="/home" className="hover:text-byte-blue transition-colors">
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

        {/* Carrinho e conta */}
        <div className="flex flex-wrap items-center gap-4">
          {status === "authenticated" && session?.user && (
            <button
              type="button"
              onClick={abrirCarrinho}
              className="border-byte-border bg-byte-bg hover:border-byte-blue hover:text-byte-blue flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 font-medium transition"
            >
              🛒 Carrinho
              <span className="bg-byte-orange text-byte-bg rounded-sm px-2 py-0.5 font-mono text-sm font-bold">
                {itens.length}
              </span>
            </button>
          )}

          {session?.user?.admin && (
            <Link
              href="/admin"
              className="bg-byte-orange text-byte-bg rounded-md px-5 py-2 font-bold transition hover:bg-orange-300"
            >
              ⚙️ Admin
            </Link>
          )}

          {status === "loading" ? (
            <span className="text-byte-muted text-sm">Carregando...</span>
          ) : session ? (
            <UserMenu name={session.user.name ?? "Minha conta"} />
          ) : (
            <Link
              href="/login"
              className="bg-byte-blue text-byte-bg rounded-md px-5 py-2 font-bold transition hover:bg-sky-300"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
