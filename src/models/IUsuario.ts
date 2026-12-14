export interface IUsuario {
    id: string,
    nome: string,
    email: string,
    emailVerificado: Date | null
    admin: boolean
    criadoEm: Date
}
