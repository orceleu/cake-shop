"use client";

import { Trash2, ArrowLeft, ShoppingBag, Plus, Minus } from "lucide-react";
import Link from "next/link";
import { useCart } from "../context/cardContext";
import Navbar from "../components/navBar";
import Footer from "../components/footer";

export default function CartPage() {
  const { cart, addToCart, clearCart } = useCart();

  // Calcul du montant total

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-5xl mx-auto w-full px-4 py-12">
        {/* En-tête de navigation */}
        <div className="mb-10">
          <Link
            href="/"
            className="group flex items-center text-pink-400 hover:text-pink-600 transition-colors inline-flex"
          >
            <ArrowLeft
              size={18}
              className="mr-2 group-hover:-translate-x-1 transition-transform"
            />
            Continuer mes achats
          </Link>
          <h1 className="text-4xl font-serif font-bold text-gray-900 mt-4">
            Votre Panier
          </h1>
        </div>

        {cart.length === 0 ? (
          /* État vide */
          <div className="text-center py-20 bg-pink-50 rounded-3xl border-2 border-dashed border-pink-100">
            <ShoppingBag size={64} className="mx-auto text-pink-200 mb-4" />
            <p className="text-xl text-gray-500 font-medium">
              Oups ! Votre panier est vide.
            </p>
            <p className="text-gray-400 mb-8">
              Il semblerait qu'aucun délice n'ait encore été choisi.
            </p>
            <Link
              href="/"
              className="bg-pink-500 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-600 transition shadow-lg shadow-pink-100"
            >
              Voir nos gâteaux
            </Link>
          </div>
        ) : (
          /* Liste des articles */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Colonne de gauche : Liste des produits */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-pink-50 hover:border-pink-200 transition-all shadow-sm group"
                >
                  {/* Placeholder Image miniature */}
                  <div className="h-24 w-24 bg-pink-100 rounded-xl flex-shrink-0 flex items-center justify-center text-[10px] text-pink-300 italic text-center px-1">
                    Photo {item.name}
                  </div>

                  {/* Détails du produit */}
                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <h3 className="font-bold text-lg text-gray-800">
                        {item.name}
                      </h3>
                      <p className="font-bold text-pink-600">{item.price}€</p>
                    </div>
                    <p className="text-sm text-gray-400 mb-3"></p>

                    <div className="flex items-center justify-between">
                      {/* Contrôle de quantité rapide */}
                      <div className="flex items-center bg-gray-50 rounded-lg px-2 py-1 gap-3">
                        <button
                          // Logique simplifiée : ici on peut aussi décrémenter
                          className="text-gray-400 hover:text-pink-500 transition"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-semibold text-sm w-4 text-center"></span>
                        <button className="text-gray-400 hover:text-pink-500 transition">
                          <Plus size={16} />
                        </button>
                      </div>

                      {/* Supprimer une ligne entière */}
                      <button className="flex items-center text-xs text-red-300 hover:text-red-500 transition-colors gap-1">
                        <Trash2 size={14} />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={clearCart}
                className="text-sm text-gray-400 hover:text-red-500 transition px-2"
              >
                Vider tout le panier
              </button>
            </div>

            {/* Colonne de droite : Résumé du paiement */}
            <div className="lg:col-span-1">
              <div className="bg-pink-50 rounded-3xl p-8 sticky top-28 border border-pink-100">
                <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">
                  Résumé
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span>9€</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span className="text-green-500 font-medium">Gratuite</span>
                  </div>
                  <div className="h-px bg-pink-200 my-4" />
                  <div className="flex justify-between items-end">
                    <span className="text-gray-900 font-bold">Total TTC</span>
                    <span className="text-3xl font-bold text-pink-600 leading-none">
                      9€
                    </span>
                  </div>
                </div>

                <button className="w-full py-4 bg-pink-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-pink-200 hover:bg-pink-600 hover:-translate-y-1 transition-all active:scale-95">
                  Valider ma commande
                </button>

                <p className="text-[10px] text-center text-pink-300 mt-4 uppercase tracking-widest font-semibold">
                  Paiement 100% sécurisé
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
