export default function Story() {
  return (
    <section id="histoire" className="bg-primary text-primary-foreground py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-light uppercase tracking-wide mb-8">De Pêche à l'Assiette</h2>
            <p className="text-lg leading-relaxed mb-6 font-light">
              Notre engagement envers la qualité commence dès la mer. Nous travaillons avec les meilleurs pêcheurs
              artisanaux pour sélectionner les sardines les plus fraîches et savoureuses.
            </p>
            <p className="text-lg leading-relaxed font-light">
              Chaque boîte est préparée avec soin, en respectant les traditions ancestrales de la conserverie, pour vous
              offrir une expérience gustative authentique et mémorable.
            </p>
            <button className="mt-8 px-8 py-3 bg-white text-black text-sm uppercase tracking-widest hover:bg-opacity-90 transition">
              Voir le Produit
            </button>
          </div>

          {/* Image */}
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="/images/gemini-generated-image-gvj9g4gvj9g4gvj9-20-281-29.png"
              alt="L'Atelier - Signage"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
