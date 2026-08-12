"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import productsData from "@/data/products.json";
import ProductCard from "./ProductCard";
import ScrollReveal from "./ScrollReveal";

export default function Products({ limit = null, showSectionTitle = true }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const cats = ["All", ...new Set(productsData.map((p) => p.category))];
    return cats;
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = productsData;
    if (activeCategory !== "All") {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (limit) {
      filtered = filtered.slice(0, limit);
    }
    return filtered;
  }, [activeCategory, searchTerm, limit]);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-page">
        {showSectionTitle && (
          <ScrollReveal className="text-center mb-12">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Our Collection
            </p>
            <h2 className="section-title">Popular Products</h2>
            <p className="section-subtitle">
              Handpicked quality items loved by our customers
            </p>
          </ScrollReveal>
        )}

        {/* Search & Filters */}
        <ScrollReveal className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search */}
            <div className="relative lg:w-80">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-12"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-dark-900 text-white shadow-soft"
                      : "bg-white text-gray-600 hover:bg-brand-50 hover:text-brand-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ScrollReveal key={product.id} delay={index * 60}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No products found.</p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your search or category filter.
            </p>
          </div>
        )}

        {/* View All */}
        {limit && (
          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary">
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}