export default function Hero() {
  return (
    <section className="relative h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/Image_202512111046.jpeg"
          alt="Sardines artisanales"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white px-6">
        <h1 className="text-5xl md:text-6xl font-light tracking-wide mb-6 text-balance">
          SAVEURS AUTHENTIQUES
          <br />
          DE LA MER
        </h1>
        <button className="bg-white text-black px-8 py-3 text-sm uppercase tracking-widest hover:bg-opacity-90 transition">
          Découvrez
        </button>
      </div>
    </section>
  )
}
