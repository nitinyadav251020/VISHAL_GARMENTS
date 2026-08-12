"use client";

import Link from "next/link";
import { Star, Phone, ArrowRight, MapPin, Clock, ShieldCheck, Truck } from "lucide-react";
import storeData from "@/data/store.json";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dark-900">
      {/* Background Image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/90 to-dark-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-dark-900/30" />

      {/* Decorative gold accent */}
      <div className="absolute -right-32 top-1/3 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl" />
      <div className="absolute -left-32 bottom-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />

      <div className="container-page relative z-10 py-32 lg:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white/90 text-sm mb-8">
            <ShieldCheck size={16} className="text-brand-400" />
            {storeData.category} • Shikohabad
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight animate-fade-in-up">
            {storeData.name}
          </h1>
          <p className="text-2xl sm:text-3xl text-brand-400 font-medium mt-3 animate-fade-in-up">
            {storeData.hindiName}
          </p>

          <p className="text-lg sm:text-xl text-white/80 mt-6 max-w-xl animate-fade-in-up">
            {storeData.tagline}. Quality shirts, jeans, t-shirts, shoes and more
            at prices that make sense.
          </p>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-8 animate-fade-in-up">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.floor(storeData.rating)
                      ? "text-brand-400 fill-brand-400"
                      : "text-white/30"
                  }
                />
              ))}
            </div>
            <span className="text-white font-semibold text-lg">
              {storeData.rating}
            </span>
            <span className="text-white/60 text-sm">
              • {storeData.totalReviews} Reviews
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 animate-fade-in-up">
            <Link href="/products" className="btn-gold text-base sm:text-lg px-8 py-4">
              Explore Collection
              <ArrowRight size={20} />
            </Link>
            <a
              href={`tel:${storeData.phone}`}
              className="btn-outline text-base sm:text-lg px-8 py-4 border-white text-white hover:bg-white/10 hover:border-brand-400 hover:text-brand-400"
            >
              <Phone size={20} />
              Call Now
            </a>
          </div>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-6 mt-12 animate-fade-in-up">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <MapPin size={16} className="text-brand-400" />
              {storeData.address}
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Clock size={16} className="text-brand-400" />
              {storeData.timing.open} - {storeData.timing.close}
            </div>
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <Truck size={16} className="text-brand-400" />
              Delivery Available
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-brand-400 rounded-full" />
        </div>
      </div>
    </section>
  );
}