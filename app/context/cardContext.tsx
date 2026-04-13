"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type Cake = { id: number; name: string; price: number };

interface CartContextType {
  cart: Cake[];
  addToCart: (cake: Cake) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cake[]>([]);

  // Charger le panier au démarrage
  useEffect(() => {
    const savedCart = localStorage.getItem("delice-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Sauvegarder à chaque modification
  useEffect(() => {
    localStorage.setItem("delice-cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (cake: Cake) => setCart((prev) => [...prev, cake]);
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
