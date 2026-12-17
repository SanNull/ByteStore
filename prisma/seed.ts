 import { JogoCrud } from "~/crud/JogoCrud"
import type { IJogo } from "~/models/IJogo"

import * as fs from 'fs';


async function pushJogos(){
     let jogosJson = fs.readFileSync("json_files/jogos.json", 'utf-8')
     let jogos : Omit<IJogo, "id">[] = JSON.parse(jogosJson)
     let jogoSize = jogos.length
     for (let index = 0; index < jogoSize; index++) {
          const jogo = jogos[index] as Omit<IJogo, "id">
          await JogoCrud().addJogo(jogo)
     }
}

pushJogos()

