"use client";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCart } from "../context/cardContext";

export default function Navbar() {
  const { cart } = useCart();
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white border-b border-pink-100 sticky top-0 z-50">
      <div className="md:text-2xl font-serif font-bold text-pink-500 tracking-tight">
        Whip<span className="  text-pink-300">Appeal</span>
      </div>
      <div className="space-x-8 font-medium text-gray-600">
        <Link href="/" className="hover:text-pink-500 transition">
          Accueil
        </Link>
        <Link href="#" className="hover:text-pink-500 transition">
          Nos Saveurs
        </Link>
      </div>
      <Link href={"/cart"} className="relative">
        <ShoppingCart className="text-gray-700 cursor-pointer hover:text-pink-500" />
        <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {cart.length}
        </span>
      </Link>
    </nav>
  );
}
