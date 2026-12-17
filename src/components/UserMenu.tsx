"use client";

import Link from "next/link";
import { useState } from "react";

export default function UserMenu({ name }: { name: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onBlur={(e) => {
        // fecha quando o foco sai do menu
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="rounded-lg bg-indigo-600 px-5 py-2 hover:bg-indigo-500"
      >
        {name} ▾
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-2 w-48 rounded-lg bg-white py-2 text-slate-900 shadow-lg">
          <Link
            href="/perfil"
            onClick={() => setOpen(false)}
            className="block px-4 py-2 hover:bg-slate-100"
          >
            Meu perfil
          </Link>
          <a
            href="../api/auth/signout"
            className="block px-4 py-2 hover:bg-slate-100"
          >
            Sair
          </a>
        </div>
      )}
    </div>
  );
}