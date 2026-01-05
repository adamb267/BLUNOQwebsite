const packages = [
  {
    name: "Starter",
    price: "$129/mo",
    features: ["50 follow-ups", "Email only", "Basic support"]
  },
  {
    name: "Growth",
    price: "$259/mo",
    features: ["200 follow-ups", "Email + SMS", "Priority support"]
  },
  {
    name: "Pro",
    price: "$399/mo",
    features: ["Unlimited", "All channels", "Dedicated support"]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="min-h-screen px-6 py-16">
      <h2 className="text-center text-4xl font-bold mb-12">Pricing</h2>
      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className="bg-[#1f1f3a] border-4 border-purple-500 p-6 rounded-xl text-center w-full max-w-sm animate-border-glow"
          >
            <h3 className="text-2xl font-semibold mb-2">{pkg.name}</h3>
            <p className="text-xl font-bold mb-4">{pkg.price}</p>
            <ul className="text-gray-300 space-y-2 mb-6">
              {pkg.features.map((f, i) => (
                <li key={i}>✓ {f}</li>
              ))}
            </ul>
            <button className="bg-purple-600 hover:bg-purple-800 transition text-white px-4 py-2 rounded-full" onClick={() => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  }}
  className="bg-purple-600 hover:bg-purple-800 transition text-white px-4 py-2 rounded-full">
              Contact me
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
