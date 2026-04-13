import CakeCard from "./components/cakeCard";
import Footer from "./components/footer";
import Navbar from "./components/navBar";

const CAKES_DATA = [
  {
    id: 1,
    name: "Velours Rose",
    flavor: "Framboise & Rose",
    price: 25,
    stock: 3,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
  },
  {
    id: 2,
    name: "Nuage Citron",
    flavor: "Citron Meringué",
    price: 22,
    stock: 12,
    image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=500",
  },
  {
    id: 3,
    name: "Choco-Rêve",
    flavor: "Chocolat Noir 70%",
    price: 28,
    stock: 0,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
  {
    id: 4,
    name: "Douceur Pistache",
    flavor: "Pistache d'Iran",
    price: 30,
    stock: 5,
    image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-12">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-serif text-gray-900 mb-4">
            Nos Créations Artisanales
          </h1>
          <p className="text-pink-400 italic">
            Le bonheur se commande en une part.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CAKES_DATA.map((cake) => (
            <CakeCard key={cake.id} {...cake} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
