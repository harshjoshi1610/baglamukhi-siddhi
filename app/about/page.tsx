export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-6 text-center">About Maa Baglamukhi Temple, Nalkheda</h1>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">Temple History</h2>
        <p className="text-sm leading-relaxed opacity-90">Maa Baglamukhi Temple is located in Nalkheda town, Agar Malwa district of Madhya Pradesh, on the eastern bank of the Lakhundar river. This temple is ancient, dating back to the Pandava era. In the sanctum sanctorum of the temple, the self-manifested idol of Maa Baglamukhi is worshipped.</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8 mb-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-3">About Acharya Aashutosh Joshi</h2>
        <p className="text-sm leading-relaxed opacity-90">Pandit Aashutosh Joshi is the priest of Maa Baglamukhi Temple, Nalkheda, dedicated to performing authentic Vedic rituals and Hawan for devotees. With deep knowledge of scriptures and tradition, he guides devotees through personalized Puja, Hawan, and astrology consultations.</p>
      </div>

      <div className="bg-[var(--color-cream)] rounded-lg border border-[var(--color-gold)]/30 p-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-4">Temple Timings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">Winter (Sheet Kaal)</h3>
            <p>Morning Aarti: 5:00 AM</p>
            <p>Temple Opens: 6:00 AM</p>
            <p>Evening Aarti: 7:00 PM</p>
            <p>Temple Closes: 9:00 PM</p>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--color-maroon)] mb-2">Summer (Grishma Kaal)</h3>
            <p>Morning Aarti: 5:00 AM</p>
            <p>Temple Opens: 6:00 AM</p>
            <p>Evening Aarti: 7:30 PM</p>
            <p>Temple Closes: 9:30 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}