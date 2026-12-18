
import { NextResponse } from "next/server";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { CompraCrud } from "~/crud/CompraCrud";
import { z } from "zod";

const compraCrud = CompraCrud();

const jogoSchema = z.object({
  idJogo: z.number().int().positive(),
});

// Busca os jogos pendentes do usuário autenticado.
async function buscarCarrinho(idUsuario: string) {
  const compras = await db.compra.findMany({
    where: {
      idComprador: idUsuario,
      finalizada: false,
    },
    include: {
      jogo: {
        include: {
          categorias: {
            include: {
              categoria: true,
            },
          },
        },
      },
    },
  });

  return compras.map(({ jogo }) => ({
    id: jogo.id,
    titulo: jogo.titulo,
    descricao: jogo.descricao,
    imagemLink: jogo.imagemLink,
    preco: jogo.preco,
    categorias: jogo.categorias.map(
      (item) => item.categoria.nome
    ),
  }));
}

// Retorna os jogos presentes no carrinho.
export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { erro: "Usuário não autenticado." },
      { status: 401 }
    );
  }

  try {
    const itens = await buscarCarrinho(session.user.id);

    return NextResponse.json({ itens });
  } catch (erro) {
    console.error("Erro ao buscar carrinho:", erro);

    return NextResponse.json(
      { erro: "Não foi possível carregar o carrinho." },
      { status: 500 }
    );
  }
}

// Adiciona um jogo ao carrinho.
export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { erro: "Usuário não autenticado." },
      { status: 401 }
    );
  }

  try {
    const dados = jogoSchema.safeParse(
      await request.json().catch(() => null)
    );

    if (!dados.success) {
      return NextResponse.json(
        { erro: "Jogo inválido." },
        { status: 400 }
      );
    }

    const { idJogo } = dados.data;

    const jogo = await db.jogo.findUnique({
      where: { id: idJogo },
    });

    if (!jogo) {
      return NextResponse.json(
        { erro: "Jogo não encontrado." },
        { status: 404 }
      );
    }

    const compra = await compraCrud.getCompra({
      idUsuario: session.user.id,
      idJogo,
    });

    if (compra?.finalizada) {
      return NextResponse.json(
        { erro: "Você já possui este jogo." },
        { status: 409 }
      );
    }

    await compraCrud.addCompra({
      idUsuario: session.user.id,
      idJogo,
    });

    const itens = await buscarCarrinho(session.user.id);

    return NextResponse.json({ itens });
  } catch (erro) {
    console.error("Erro ao adicionar jogo:", erro);

    return NextResponse.json(
      { erro: "Não foi possível adicionar o jogo." },
      { status: 500 }
    );
  }
}

// Remove um jogo ainda não comprado.
export async function DELETE(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { erro: "Usuário não autenticado." },
      { status: 401 }
    );
  }

  try {
    const dados = jogoSchema.safeParse(
      await request.json().catch(() => null)
    );

    if (!dados.success) {
      return NextResponse.json(
        { erro: "Jogo inválido." },
        { status: 400 }
      );
    }

    await compraCrud.cancelarCompra({
      idUsuario: session.user.id,
      idJogo: dados.data.idJogo,
    });

    const itens = await buscarCarrinho(session.user.id);

    return NextResponse.json({ itens });
  } catch (erro) {
    console.error("Erro ao remover jogo:", erro);

    return NextResponse.json(
      { erro: "Não foi possível remover o jogo." },
      { status: 500 }
    );
  }
}

// Finaliza todos os jogos pendentes do carrinho.
export async function PATCH() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { erro: "Usuário não autenticado." },
      { status: 401 }
    );
  }

  try {
    const resultado = await compraCrud.finalizarCarrinho(
      session.user.id
    );

    if (resultado.count === 0) {
      return NextResponse.json(
        { erro: "Seu carrinho está vazio." },
        { status: 400 }
      );
    }

    const itens = await buscarCarrinho(session.user.id);

    return NextResponse.json({
      mensagem: "Compra finalizada com sucesso!",
      quantidade: resultado.count,
      itens,
    });
  } catch (erro) {
    console.error("Erro ao finalizar compra:", erro);

    return NextResponse.json(
      { erro: "Não foi possível finalizar a compra." },
      { status: 500 }
    );
  }
}
