import {auth} from "~/server/auth";
import { redirect } from "next/navigation"; // ajuste para o seu caminho
import AdminPainel from "./adminPainel";

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (!(session.user.admin)) redirect("/home");

  return <AdminPainel />;
}