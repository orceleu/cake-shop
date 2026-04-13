"use client";
import Image from "next/image";
import { useCart } from "../context/cardContext";

// Ne pas oublier pour pouvoir utiliser useCart

interface CakeProps {
  id: number; // Ajout de l'ID ici
  name: string;
  flavor?: string;
  price: number;
  stock: number;
  image: string;
}

export default function CakeCard({
  id,
  name,
  flavor,
  price,
  stock,
  image,
}: CakeProps) {
  const { addToCart } = useCart();
  const isLowStock = stock > 0 && stock <= 5;

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-pink-50">
      <div className="h-64 bg-pink-100 relative flex items-center justify-center">
        <img src={image} alt={name} className="h-64 w-full object-cover" />
        {isLowStock && (
          <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
            Stock Faible !
          </span>
        )}
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif font-bold text-gray-800">{name}</h3>
          <span className="text-lg font-bold text-pink-600">{price}$</span>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          Saveur : <span className="text-pink-400">{flavor}</span>
        </p>

        <button
          disabled={stock === 0}
          onClick={() => addToCart({ id, name, price })} // Maintenant 'id' est reconnu !
          className={`w-full py-3 rounded-xl font-semibold transition ${
            stock === 0
              ? "bg-gray-200 cursor-not-allowed text-gray-500"
              : "bg-pink-500 text-white hover:bg-pink-600 shadow-pink-200 shadow-lg active:scale-95"
          }`}
        >
          {stock === 0 ? "Rupture de stock" : "Ajouter au panier"}
        </button>
      </div>
    </div>
  );
}
