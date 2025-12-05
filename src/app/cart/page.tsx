"use client";

import React from "react";
import { useCartStore } from "@/store/cartStore";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";

export default function CartPage() {
  const cart = useCartStore((state) => state.cart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const toggleFavorite = useCartStore((state) => state.toggleFavorite);
  const favorites = useCartStore((state) => state.favorites);

  const total = cart.reduce(
    (acc, item) => acc + item.price * (item.quantity || 1),
    0
  );

  if (cart.length === 0)
    return (
      <p className="text-center mt-20 text-gray-600">Your cart is empty.</p>
    );

  return (
    <div className="min-h-screen px-6 md:px-16 py-12 bg-gray-50">
      <h1 className="text-4xl font-bold mb-8 text-center">Your Cart</h1>

      <div className="grid grid-cols-1 gap-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-cover rounded-md"
              />
              <div>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
                <p className="text-gray-800 font-medium mt-1">
                  ${(item.price * (item.quantity || 1)).toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => toggleFavorite(item.id)}
                className="text-red-500 text-2xl hover:scale-110 transition"
              >
                {favorites.includes(item.id) ? (
                  <AiFillHeart />
                ) : (
                  <AiOutlineHeart />
                )}
              </button>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 font-semibold hover:text-red-800 transition"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
        <div className="flex gap-4">
          <button
            onClick={clearCart}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
          >
            Clear Cart
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
