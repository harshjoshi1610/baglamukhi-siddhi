export default function Pujas() {
  const pujas = [
    { name: "Maa Baglamukhi Hawan", desc: "Authentic fire ritual invoking Maa Baglamukhi's blessings for protection, victory, and removal of obstacles." },
    { name: "Maa Baglamukhi Puja", desc: "Traditional worship performed at the sanctum, seeking divine grace and inner strength." },
    { name: "Maa Baglamukhi Anushthan", desc: "Comprehensive multi-day ritual for deeper spiritual protection and prosperity." },
    { name: "Jyotish Consultation", desc: "Personalized astrology guidance to understand your challenges and choose the right remedy." },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">Our Pujas & Services</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">Authentic Vedic rituals performed at Nalkheda Siddha Peeth. Contact us for detailed guidance on which puja suits your need.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {pujas.map((puja) => (
          <div key={puja.name} className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-6">
            <h3 className="text-lg font-bold text-[var(--color-maroon)] mb-2">{puja.name}</h3>
            <p className="text-sm opacity-80 mb-4">{puja.desc}</p>
            <a href="/contact" className="text-sm font-semibold text-[var(--color-gold)] hover:text-[var(--color-gold-light)]">Book This Puja →</a>
          </div>
        ))}
      </div>

      <div className="text-center mt-12 bg-[var(--color-cream)] rounded-lg p-8 border border-[var(--color-gold)]/30">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">Not Sure Which Puja is Right for You?</h2>
        <p className="text-sm opacity-80 mb-4">Speak directly with Pandit Aashutosh Joshi for personalized guidance.</p>
        <a href="/contact" className="inline-block bg-[var(--color-maroon)] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[var(--color-maroon-dark)] transition">Contact Us</a>
      </div>
    </div>
  );
}