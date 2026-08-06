export default function Home() {
  return (
    <div>
      <section className="bg-[var(--color-yellow-light)] py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[var(--color-gold)] font-semibold mb-2 tracking-wide">Nalkheda Siddha Peeth</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[var(--color-maroon)] mb-4">Maa Baglamukhi Hawan Booking</h1>
          <p className="text-lg text-[var(--color-text)] opacity-90 mb-8 max-w-2xl mx-auto">Book authentic Maa Baglamukhi Hawan and Jyotish consultation, performed at the sacred Nalkheda Siddha Peeth.</p>
          <a href="/contact" className="inline-block bg-[var(--color-maroon)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-maroon-dark)] transition">Book Your Hawan Now</a>
        </div>
      </section>

      <section className="bg-[var(--color-cream)] py-8 px-4 border-y border-[var(--color-gold)]/30">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-center text-sm font-medium text-[var(--color-maroon)]">
          <span>Authentic Vedic Rituals</span>
          <span>Nalkheda Siddha Peeth</span>
          <span>Live Video Sankalp</span>
          <span>Worldwide Prasad Delivery</span>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-[var(--color-maroon)] mb-10">Our Main Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--color-gold)]/20">
              <h3 className="text-xl font-bold text-[var(--color-maroon)] mb-2">Maa Baglamukhi Hawan</h3>
              <p className="text-sm opacity-80">Authentic fire ritual for protection, victory, and removal of obstacles, performed by experienced Acharyas.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[var(--color-gold)]/20">
              <h3 className="text-xl font-bold text-[var(--color-maroon)] mb-2">Jyotish Consultation</h3>
              <p className="text-sm opacity-80">Personalized astrology guidance to understand your challenges and choose the right remedy.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-maroon)] py-12 px-4 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Ready to Begin Your Spiritual Journey?</h2>
        <a href="/contact" className="inline-block bg-[var(--color-gold)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-gold-light)] transition">Book Now</a>
      </section>
    </div>
  );
}