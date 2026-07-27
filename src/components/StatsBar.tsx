export const StatsBar = () => {
  const stats = [
    { label: "Disponibilidade de Atendimento", value: "24/7" },
    { label: "Pronto para Usar", value: "< 5 min" },
    { label: "Ativação Autônoma", value: "100%" },
    { label: "Vendas Perdidas por Demora", value: "0" },
  ];

  return (
    <section className="py-10 bg-white border-y border-emerald-100">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="p-3">
              <div className="text-2xl sm:text-4xl font-extrabold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
