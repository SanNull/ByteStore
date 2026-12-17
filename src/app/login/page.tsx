
import Link from "next/link";
import { signIn } from "~/server/auth";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-r from-slate-950 to-indigo-950 px-6 text-white">

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <h1 className="text-center text-4xl font-bold">
          Game<span className="text-indigo-400">Store</span>
        </h1>

        <h2 className="mt-8 text-center text-2xl font-bold">
          Entrar na sua conta
        </h2>

        <p className="mt-3 text-center text-slate-400">
          Acesse sua conta para continuar explorando a loja.
        </p>

        <form
          className="mt-8"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/home" });
          }}
        >
          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-indigo-600 px-6 py-3 font-medium hover:bg-indigo-500"
          >
            Entrar com Google
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link
            href="/home"
            className="text-sm text-slate-400 hover:text-white"
          >
            Voltar para a loja
          </Link>
        </div>

      </div>

    </main>
  );
}
