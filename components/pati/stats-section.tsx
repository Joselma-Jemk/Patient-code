import { statistiques } from "@/lib/data";
import { cardClass, headerBgClass, mutedClass } from "./styles";

export function StatsSection() {
  return (
    <section className={`py-12 ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statistiques.slice(0, 4).map((stat) => (
            <div key={stat.libelle} className={`text-center p-6 rounded-xl shadow-md ${cardClass}`}>
              <div className="text-3xl mb-2">{stat.icone}</div>
              <div className="text-2xl font-bold text-green-600">{stat.valeur}</div>
              <div className={mutedClass}>{stat.libelle}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
