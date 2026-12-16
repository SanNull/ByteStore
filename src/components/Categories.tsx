const categorias = [
  { nome: "Ação", icone: "⚔️" },
  { nome: "Aventura", icone: "🧭" },
  { nome: "RPG", icone: "🛡️" },
  { nome: "Corrida", icone: "🏎️" },
  { nome: "Esportes", icone: "🏆" },
  { nome: "Simulação", icone: "🎮" }
];

export default function Categories() {
  return (
    <section className="mx-4 my-10 md:mx-10">

      <h2 className="mb-6 text-3xl font-bold">
        Explore por categoria
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

        {categorias.map((categoria) => (
          <div
            key={categoria.nome}
            className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center transition hover:border-indigo-500"
          >
                        <span className="text-4xl">
                            {categoria.icone}
                        </span>

            <h3 className="mt-3 font-bold">
              {categoria.nome}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}