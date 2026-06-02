import { cardClass, headerBgClass, mutedClass } from "./styles";

const points = [
  {
    icone: "🌱",
    titre: "Plants certifiés",
    desc: "Tous nos plants sont sélectionnés et contrôlés pour garantir la meilleure qualité et un taux de survie optimal.",
  },
  {
    icone: "🚚",
    titre: "Livraison partout au Bénin",
    desc: "Nous livrons vos plants dans les meilleures conditions pour préserver leur santé pendant le transport.",
  },
  {
    icone: "📞",
    titre: "Conseil personnalisé",
    desc: "Notre équipe d'experts vous accompagne dans le choix des variétés adaptées à votre sol et votre climat.",
  },
];

export function AboutSection() {
  return (
    <section id="apropos" className={`py-12 ${headerBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold mb-4">Pourquoi choisir Pati Pépinière ?</h3>
        <div className="grid md:grid-cols-3 gap-8 mt-8">
          {points.map((p) => (
            <div key={p.titre} className={`p-6 rounded-xl shadow-md ${cardClass}`}>
              <div className="text-4xl mb-4">{p.icone}</div>
              <h4 className="font-bold text-lg mb-2">{p.titre}</h4>
              <p className={mutedClass}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
