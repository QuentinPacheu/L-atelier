const PRODUCTS = [
  {
    id: 1,
    name: "Sardines à l'Huile",
    description: "Sardines fraîchement pêchées, conservées dans une huile d'olive extra vierge de qualité supérieure.",
    image: "/images/image-202512110923.jpeg",
  },
  {
    id: 2,
    name: "Sardines Épicées",
    description: "Un mélange savoureux d'épices méditerranéennes pour une expérience gustative unique et intense.",
    image: "/sardines-spiced-tin.jpg",
  },
  {
    id: 3,
    name: "Sardines Nature",
    description: "La pureté des sardines sauvages, sans additif. Goût authentique et naturel à découvrir.",
    image: "/sardines-natural-tin.jpg",
  },
]

export default function Products() {
  return (
    <section id="produits" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-light text-center mb-16 text-primary uppercase tracking-wide">Nos Produits</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="flex flex-col items-center">
              {/* Product Image */}
              <div className="mb-8 w-full aspect-square rounded-lg overflow-hidden shadow-md">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Product Info */}
              <h3 className="text-xl font-semibold text-primary mb-4 text-center">{product.name}</h3>
              <p className="text-center text-muted-foreground mb-6 text-sm leading-relaxed">{product.description}</p>
              <button className="px-8 py-2 border-2 border-primary text-primary text-xs uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition">
                Voir le Produit
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
