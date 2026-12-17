"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCart } from "./CartProvider";
import UserMenu from "./UserMenu";

export default function Navbar() {
  const { itens, abrirCarrinho } = useCart();
  const { data: session, status } = useSession();

  return (
    <header className="bg-slate-900 px-8 py-4 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">

        <Link href="/home" className="text-2xl font-bold">
          Byte<span className="text-indigo-400">Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/home">Início</Link>
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/sobre">Sobre nós</Link>
        </nav>

        <div className="flex items-center gap-4">

          <button
            type="button"
            onClick={abrirCarrinho}
            className="cursor-pointer rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800"
          >
            🛒 Carrinho ({itens.length})
          </button>

          {status === "loading" ? (
            <span className="text-sm text-slate-400">
                            Carregando...
                        </span>
          ) : session ? (
            <UserMenu
              name={session.user.name ?? "Minha conta"}
            />
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-5 py-2 hover:bg-indigo-500"
            >
              Entrar
            </Link>
          )}

        </div>

      </div>
    </header>
  );
}