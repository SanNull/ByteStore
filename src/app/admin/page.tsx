import { auth } from "~/server/auth";
import { redirect } from "next/navigation"; // ajuste para o seu caminho
import AdminPainel from "./adminPainel";
import { JogoCrud } from "../../crud/JogoCrud";
import type { IJogo } from "~/models/IJogo";


export default async function AdminPage() {
  const jogos = await JogoCrud().getJogos();
  const addJogo = async (jogo: Omit<IJogo, "id">) => {
    "use server"
    await JogoCrud().addJogo(jogo); 
     redirect("/admin")
  };

    const removeJogo = async (id: number) => {
      "use server"
    await JogoCrud().removerJogo(id);
    redirect("/admin")
  };

  const updateJogo = async (jogo: Omit<IJogo, "id">, id: number) => {
    "use server"
    let j : IJogo = {
      id: id,
      categorias: jogo.categorias,
      descricao: jogo.descricao,
      imagemLink: jogo.imagemLink,
      preco: jogo.preco,
      titulo: jogo.titulo
    }
    await JogoCrud().updateJogo(j)
    redirect("/admin")
  }

  const callback = () => {
    return {
      addJogo: addJogo,
      removeJogo: removeJogo,
      updateJogo: updateJogo
    }
  }


  const session = await auth();

  if (!session?.user) redirect("/login");
  if (!session.user.admin) redirect("/home");

  return <AdminPainel jogos={jogos} tamanhoJogos={jogos.length} callback = {callback()}/>;
}
