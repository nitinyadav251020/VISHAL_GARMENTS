"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop",
    alt: "Store interior",
    category: "Store",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=2070&auto=format&fit=crop",
    alt: "Shirt collection",
    category: "Products",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=2070&auto=format&fit=crop",
    alt: "Jeans display",
    category: "Products",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2070&auto=format&fit=crop",
    alt: "T-shirt rack",
    category: "Products",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop",
    alt: "Fashion store",
    category: "Store",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    alt: "Fashion display",
    category: "Products",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=2070&auto=format&fit=crop",
    alt: "Clothing rack",
    category: "Store",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2070&auto=format&fit=crop",
    alt: "Men's fashion",
    category: "Products",
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigate = (direction) => {
    if (lightboxIndex === null) return;
    const newIndex =
      (lightboxIndex + direction + galleryImages.length) % galleryImages.length;
    setLightboxIndex(newIndex);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-page">
        <ScrollReveal className="text-center mb-12">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Gallery
          </p>
          <h2 className="section-title">Inside Our Store</h2>
          <p className="section-subtitle">
            Take a look at our collection and store
          </p>
        </ScrollReveal>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {galleryImages.map((image, index) => (
            <ScrollReveal
              key={image.id}
              delay={index * 40}
              className="mb-4 break-inside-avoid"
            >
              <button
                onClick={() => openLightbox(index)}
                className="group relative w-full overflow-hidden rounded-2xl cursor-pointer block"
              >
                <div
                  className="bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{
                    backgroundImage: `url('${image.src}')`,
                    height: `${(index % 3) * 40 + 200}px`,
                  }}
                />
                <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/40 transition-all duration-300" />
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-dark-900 text-xs font-medium">
                    {image.category}
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[60] bg-dark-900/95 backdrop-blur flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-brand-400 transition-colors"
            onClick={closeLightbox}
            aria-label="Close"
          >
            <X size={32} />
          </button>

          <button
            className="absolute left-4 sm:left-8 text-white hover:text-brand-400 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(-1);
            }}
            aria-label="Previous image"
          >
            <ChevronLeft size={40} />
          </button>

          <div
            className="max-w-4xl w-full h-[70vh] bg-cover bg-center rounded-2xl shadow-2xl"
            style={{
              backgroundImage: `url('${galleryImages[lightboxIndex].src}')`,
            }}
            onClick={(e) => e.stopPropagation()}
          />

          <button
            className="absolute right-4 sm:right-8 text-white hover:text-brand-400 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(1);
            }}
            aria-label="Next image"
          >
            <ChevronRight size={40} />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm">
            {galleryImages[lightboxIndex].alt} • {lightboxIndex + 1} /{" "}
            {galleryImages.length}
          </div>
        </div>
      )}
    </section>
  );
}