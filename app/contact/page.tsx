export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-maroon)] mb-4 text-center">Book Your Puja / Contact Us</h1>
      <p className="text-center text-sm opacity-80 mb-12 max-w-xl mx-auto">Reach out via WhatsApp, call, or fill the form below and we will get back to you.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
        <a href="https://wa.me/918109875171" className="bg-green-600 text-white rounded-lg p-6 text-center font-semibold hover:bg-green-700 transition">WhatsApp Us</a>
        <a href="tel:+918109875171" className="bg-[var(--color-maroon)] text-white rounded-lg p-6 text-center font-semibold hover:bg-[var(--color-maroon-dark)] transition">Call Now</a>
        <a href="mailto:info@baglamukhisiddhi.com" className="bg-[var(--color-gold)] text-white rounded-lg p-6 text-center font-semibold hover:bg-[var(--color-gold-light)] transition">Email Us</a>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-[var(--color-gold)]/20 p-8">
        <h2 className="text-xl font-bold text-[var(--color-maroon)] mb-6">Or Fill This Form</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="Your name" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <input type="tel" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="Your phone number" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Which Puja are you interested in?</label>
            <input type="text" className="w-full border border-gray-300 rounded-md px-4 py-2" placeholder="e.g. Baglamukhi Hawan" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Describe Your Requirement</label>
            <textarea className="w-full border border-gray-300 rounded-md px-4 py-2" rows={4} placeholder="Tell us about your requirement"></textarea>
          </div>
          <button type="submit" className="bg-[var(--color-maroon)] text-white px-8 py-3 rounded-full font-semibold hover:bg-[var(--color-maroon-dark)] transition">Send Request</button>
        </form>
      </div>
    </div>
  );
}