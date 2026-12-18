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

      <h2 className="mb-6 font-mono text-2xl font-bold
      text-white md:text-3xl">
        Explore por <span className="text-byte-blue">categoria</span>
      </h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

        {categorias.map((categoria) => (
          <div
            key={categoria.nome}
            className="group rounded-md border border-byte-border
            bg-byte-panel p-6 text-center transition-all
            hover:border-byte-blue hover:bg-byte-panel/80"
          >
            <span className="block text-4xl transition-transform
            motion-safe:group-hover:scale-110">
              {categoria.icone}
            </span>

            <h3 className="mt-3 font-mono text-sm font-bold
            uppercase text-byte-blue">
              {categoria.nome}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}