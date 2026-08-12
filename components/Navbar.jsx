"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Shirt, ShoppingBag } from "lucide-react";
import storeData from "@/data/store.json";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Reviews", path: "/reviews" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // When not scrolled, header sits on dark hero/page-header → use light text
  // When scrolled, header gets white bg → use dark text
  const isLight = !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft py-3"
          : "bg-transparent py-4"
      }`}
    >
      <nav className="container-page flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isLight
                ? "bg-white/10 text-brand-400 group-hover:bg-brand-500 group-hover:text-white"
                : "bg-dark-900 text-brand-400 group-hover:bg-brand-500 group-hover:text-white"
            }`}
          >
            <Shirt size={22} />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-display font-bold text-lg leading-tight transition-colors duration-300 ${
                isLight ? "text-white" : "text-dark-900"
              }`}
            >
              Vishal Garments
            </span>
            <span
              className={`text-[10px] leading-tight font-medium tracking-wide transition-colors duration-300 ${
                isLight ? "text-white/70" : "text-gray-500"
              }`}
            >
              विशाल गारमेंट्स • Shikohabad
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(link.path));

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? isLight
                      ? "text-brand-400 bg-white/10"
                      : "text-brand-600 bg-brand-50"
                    : isLight
                    ? "text-white/90 hover:text-brand-400 hover:bg-white/10"
                    : "text-dark-900 hover:text-brand-600 hover:bg-brand-50"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative p-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              isLight
                ? "text-white hover:bg-white/10"
                : "text-dark-900 hover:bg-brand-50"
            }`}
            aria-label="Open cart"
          >
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-brand-500 text-white text-[11px] font-bold flex items-center justify-center shadow-gold">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </button>

          {/* Call Button - Desktop */}
          <a
            href={`tel:${storeData.phone}`}
            className={`hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              isLight
                ? "bg-white/10 text-white hover:bg-brand-500 hover:shadow-gold"
                : "bg-dark-900 text-white hover:bg-brand-500 hover:shadow-gold"
            }`}
          >
            <Phone size={16} />
            Call Now
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isLight
                ? "text-white hover:bg-white/10"
                : "text-dark-900 hover:bg-gray-100"
            }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white/95 backdrop-blur-md ${
          isOpen ? "max-h-96 shadow-soft" : "max-h-0"
        }`}
      >
        <div className="container-page py-4 flex flex-col gap-1">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.path ||
              (link.path !== "/" && pathname.startsWith(link.path));

            return (
              <Link
                key={link.path}
                href={link.path}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "text-brand-600 bg-brand-50"
                    : "text-dark-900 hover:bg-gray-50"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <a
            href={`tel:${storeData.phone}`}
            className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-dark-900 text-white text-sm font-medium hover:bg-brand-500 transition-colors"
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>
      </div>
    </header>
  );
}