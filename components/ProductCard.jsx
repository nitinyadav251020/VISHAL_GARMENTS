"use client";

import { Star, ShoppingBag, Check } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product.available) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="card card-hover overflow-hidden group">
      {/* Image */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-100">
        <div
          className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
          style={{ backgroundImage: `url('${product.image}')` }}
        />
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-500 text-white text-xs font-semibold shadow-gold">
            {product.badge}
          </span>
        )}
        {/* Availability */}
        {!product.available && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
            <span className="px-4 py-2 bg-dark-900 text-white text-sm font-medium rounded-full">
              Out of Stock
            </span>
          </div>
        )}
        {/* Quick action */}
        <div className="absolute bottom-3 right-3">
          <button
            onClick={handleAddToCart}
            disabled={!product.available}
            className={`w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center transition-all duration-300 -translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 cursor-pointer ${
              added
                ? "bg-green-500 text-white"
                : "text-dark-900 hover:bg-brand-500 hover:text-white"
            } ${
              !product.available
                ? "opacity-0 pointer-events-none"
                : ""
            }`}
            aria-label={`Add ${product.name} to bag`}
          >
            {added ? <Check size={18} /> : <ShoppingBag size={18} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
            {product.category}
          </span>
          <div className="flex items-center gap-1">
            <Star size={14} className="text-brand-400 fill-brand-400" />
            <span className="text-xs font-semibold text-dark-900">
              {product.rating}
            </span>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>
        </div>

        <h3 className="font-semibold text-dark-900 text-sm sm:text-base mb-2 line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-brand-600">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          {product.oldPrice && (
            <>
              <span className="text-sm text-gray-400 line-through">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-semibold text-green-600">
                {Math.round(
                  ((product.oldPrice - product.price) / product.oldPrice) * 100
                )}
                % off
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}