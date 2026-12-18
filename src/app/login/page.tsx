import Link from "next/link";
import { signIn } from "~/server/auth";

export default function LoginPage() {
  return (
    <main className="bg-byte-bg relative isolate flex min-h-dvh items-center justify-center px-6 py-10 text-white">

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[url('/images/retro-hero.webp')] bg-cover bg-center"
      />

      <div
        aria-hidden="true"
        className="bg-byte-bg/75 absolute inset-0 -z-10"
      />

      <div className="border-byte-border bg-byte-panel/95 w-full max-w-md rounded-xl border p-8 shadow-2xl">
        <h1 className="text-center font-mono text-4xl font-extrabold">
          Byte<span className="text-byte-blue">Store</span>
          <span className="text-byte-orange">.</span>
        </h1>

        <h2 className="mt-8 text-center font-mono text-2xl font-bold">
          Entrar na sua conta
        </h2>

        <p className="text-byte-muted mt-3 text-center">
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
            className="bg-byte-blue text-byte-bg w-full cursor-pointer rounded-md px-6 py-3 font-bold transition-colors hover:bg-sky-300"
          >
            Entrar com Google
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link
            href="/home"
            className="text-byte-muted hover:text-byte-blue text-sm transition-colors"
          >
            Voltar para a loja
          </Link>
        </div>
      </div>
    </main>
  );
}
