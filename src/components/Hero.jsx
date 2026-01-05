export default function Hero() {
  return (
    <section className="h-screen flex items-center justify-center text-center px-4" id="hero">
      <div className="max-w-2xl animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Re-engage Lost Leads with <span className="text-purple-400">blunoq.</span>
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          blunoq. automatically follows up with leads who went quiet — via Email, SMS, or WhatsApp.
        </p>
        <a href="#pricing" className="px-6 py-3 bg-purple-500 text-white rounded-full hover:bg-purple-700 transition">
          View Pricing
        </a>
      </div>
    </section>
  );
}
