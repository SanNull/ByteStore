import { redirect } from "next/navigation";
import { auth } from "~/server/auth";

export default async function MinhasCompras() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return <h1>Compras de {session.user.name}</h1>;
}