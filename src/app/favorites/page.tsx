"use client";
import React from "react";
import { useCartStore } from "@/store/cartStore";
import { useQuery } from "@tanstack/react-query";
import { Product } from "../shop/page";

function FavoritesPage() {
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("http://localhost:3000/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
  });

  const toggleFavorite = useCartStore((state) => state.toggleFavorite);
  const favorites = useCartStore((state) => state.favorites);

  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id)
  );

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading favorites...</p>
      </div>
    );

  if (isError)
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-500 text-lg">Failed to load products.</p>
      </div>
    );

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">My Favorites</h1>

      {favoriteProducts.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          You have no favorite products yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg shadow hover:shadow-lg transition-shadow duration-300 p-4 flex flex-col items-center bg-white"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-32 h-32 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold text-center mb-2">
                {product.title}
              </h2>
              <p className="text-gray-700 font-medium mb-4">${product.price}</p>
              <button
                onClick={() => toggleFavorite(product.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors duration-200"
              >
                Remove ❤️
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FavoritesPage;
