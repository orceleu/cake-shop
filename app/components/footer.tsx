import { BsInstagram } from "react-icons/bs";
import { PiPinterestLogo } from "react-icons/pi";

export default function Footer() {
  return (
    <footer className="bg-pink-50 border-t border-pink-100 py-12 mt-20">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center">
        <h3 className="font-serif text-xl text-pink-600 mb-4">
          Suivez notre douceur
        </h3>
        <div className="flex space-x-6">
          <a href="#" className="text-pink-400 hover:text-pink-600 transition">
            <BsInstagram size={28} />
          </a>
          <a href="#" className="text-pink-400 hover:text-pink-600 transition">
            <PiPinterestLogo size={28} />
          </a>
        </div>
        <p className="mt-8 text-pink-300 text-sm">
          © 2024 Délice Cakes. Fait avec amour.
        </p>
      </div>
    </footer>
  );
}
