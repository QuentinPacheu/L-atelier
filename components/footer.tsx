export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <img src="/images/e.png" alt="Logo" className="h-12 mb-4" />
            <p className="text-sm leading-relaxed font-light">
              Depuis plusieurs générations, nous perpétuons l'art de la conserverie artisanale avec passion et
              dévouement.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm uppercase tracking-widest font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#produits" className="hover:text-accent transition">
                  Nos Produits
                </a>
              </li>
              <li>
                <a href="#histoire" className="hover:text-accent transition">
                  Notre Histoire
                </a>
              </li>
              <li>
                <a href="#recettes" className="hover:text-accent transition">
                  Recettes
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-widest font-semibold mb-6">Contact</h4>
            <div className="space-y-3 text-sm font-light">
              <p>Email: contact@conserverie.fr</p>
              <p>Téléphone: +33 (0) 1 23 45 67 89</p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="hover:text-accent transition">
                  Facebook
                </a>
                <a href="#" className="hover:text-accent transition">
                  Instagram
                </a>
                <a href="#" className="hover:text-accent transition">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-opacity-20 border-white pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest">
            <p className="font-light">De pêche à l'assiette, notre engagement qualité</p>
            <p className="mt-4 md:mt-0">&copy; 2025 Conserverie Artisanale. Tous droits réservés.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
