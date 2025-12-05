"use client";

import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import ShopFilters from "@/components/ShopFilterer";
import { useCartStore } from "@/store/cartStore";

export interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: number;
  stock: number;
  image: string;
  description: string;
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOption, setSortOption] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    favorites,
    toggleFavorite,
  } = useCartStore();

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

  const categories = useMemo(() => {
    const cats = products.map((p) => p.category);
    return Array.from(new Set(cats));
  }, [products]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    switch (sortOption) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "rating-asc":
        result = [...result].sort((a, b) => a.rating - b.rating);
        break;
      case "rating-desc":
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [products, selectedCategory, sortOption, searchTerm]);

  if (isLoading)
    return (
      <p className="text-center text-gray-600 mt-20">Loading products...</p>
    );

  if (isError)
    return (
      <p className="text-center text-red-500 mt-20">Failed to load products.</p>
    );

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-16 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Shop Our Products
      </h1>

      <ShopFilters
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortOption={sortOption}
        setSortOption={setSortOption}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => {
          // Check if product is already in cart
          const cartItem = cart.find((item) => item.id === product.id);
          const quantity = cartItem?.quantity || 0;

          return (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition p-4 relative flex flex-col items-center"
            >
              {/* Favorite */}
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-3 right-3 text-red-500 text-2xl hover:scale-110 transition"
              >
                {favorites.includes(product.id) ? (
                  <AiFillHeart />
                ) : (
                  <AiOutlineHeart />
                )}
              </button>

              {/* Product Image */}
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h2 className="text-lg font-semibold text-gray-800">
                {product.title}
              </h2>
              <p className="text-gray-600 mt-2">${product.price.toFixed(2)}</p>

              {quantity === 0 ? (
                <button
                  onClick={() => addToCart({ ...product, quantity: 1 })}
                  className="mt-4 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition"
                >
                  Add to Cart
                </button>
              ) : (
                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(product.id)}
                    className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => increaseQuantity(product.id)}
                    className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
