import { UsuarioCrud } from "~/crud/UsuarioCrud"
const main = async () => {
    await UsuarioCrud().addUser({
        email: "finalmente@gmail.com",
        admin: false,
        nome: "finalmente",
        emailVerificado: null,
        criadoEm: new Date()

    })
}   

main()

