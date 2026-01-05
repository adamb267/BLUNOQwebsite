export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#0f0c29] px-6 py-4 shadow-lg flex justify-between items-center">
      <div className="text-white text-2xl font-bold">blunoq<span className="text-purple-400">.</span></div>
      <ul className="flex gap-6 text-white">
        <li><a href="#about" className="hover:text-purple-300">About</a></li>
        <li><a href="#pricing" className="hover:text-purple-300">Pricing</a></li>
        <li><a href="#contact" className="hover:text-purple-300">Contact</a></li>
      </ul>
    </nav>
  );
}
