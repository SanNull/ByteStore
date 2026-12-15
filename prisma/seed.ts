 import { JogoCrud } from "~/crud/JogoCrud"
 import { CompraCrud } from "~/crud/CompraCrud"
import type { IUsuario } from "~/models/IUsuario"
const main = async () => {
     await JogoCrud().addJogo({
          titulo: "yaoi",
          categorias: [
               "suspense", "animador"
          ],
          descricao: "yaoi e bao dms",
          imagemLink: "",
          preco: 1000
     })
}   

main()

