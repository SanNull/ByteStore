export interface IConta {
    id: string,
    userId: string,
    tipo: string, 
    provedor: string
    provedorContaId: string
    tokenRefresh: string | null
    tokenAcesso: string | null
    tokenTipo: string | null
    idToken: string | null
    estadoSessao: string | null
    expiraEm: number | null
    escopo: string | null
    refreshExpirarTokenEm: number | null    
    }