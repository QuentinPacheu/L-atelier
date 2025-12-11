export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/images/e.png" alt="Logo Conserverie" className="h-12 w-auto" />
          <div className="text-sm font-medium tracking-wide">Conserverie Artisanale</div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
          <a href="#produits" className="hover:text-accent transition">
            Nos Produits
          </a>
          <a href="#histoire" className="hover:text-accent transition">
            Notre Histoire
          </a>
          <a href="#contact" className="hover:text-accent transition">
            Contact
          </a>
        </nav>

        {/* Auth */}
        <button className="text-xs uppercase tracking-wider hover:text-accent transition">Mon Compte</button>
      </div>
    </header>
  )
}
