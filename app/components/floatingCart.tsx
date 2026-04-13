"use client";
import { Trash2, ShoppingBasket } from "lucide-react";
import { useCart } from "../context/cardContext";
import Link from "next/link";

export default function FloatingCart() {
  const { cart, clearCart } = useCart();

  if (cart.length === 0) return null;

  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
      {/* Tooltip Total */}
      <div className="bg-white px-4 py-2 rounded-lg shadow-xl border border-pink-100 text-pink-600 font-bold animate-bounce">
        Total: {total}€
      </div>

      <div className="flex gap-2">
        {/* Bouton Supprimer Tout */}
        <button
          onClick={clearCart}
          className="bg-red-500 text-white p-4 rounded-full shadow-lg hover:bg-red-600 transition-all hover:scale-110"
          title="Vider le panier"
        >
          <Trash2 size={24} />
        </button>

        {/* Badge Panier */}
        <Link href={"/cart"}>
          <div className="bg-pink-500 text-white p-4 rounded-full shadow-lg flex items-center gap-2">
            <ShoppingBasket size={24} />
            <span className="font-bold border-l pl-2">{cart.length}</span>
          </div>
        </Link>
      </div>
    </div>
  );
}
