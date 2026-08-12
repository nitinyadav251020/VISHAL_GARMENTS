import Link from "next/link";
import { Phone, MapPin, Clock, Instagram, MessageCircle, Shirt, Star } from "lucide-react";
import storeData from "@/data/store.json";

export default function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    storeData.mapCode
  )}`;

  return (
    <footer className="bg-dark-900 text-white">
      {/* Main Footer */}
      <div className="container-page py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white">
                <Shirt size={22} />
              </div>
              <div>
                <p className="font-display font-bold text-lg leading-tight">
                  Vishal Garments
                </p>
                <p className="text-xs text-white/50">विशाल गारमेंट्स</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Premium men's fashion store in Shikohabad. Quality products at
              affordable prices with delivery available.
            </p>
            <div className="flex items-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.floor(storeData.rating)
                      ? "text-brand-400 fill-brand-400"
                      : "text-white/20"
                  }
                />
              ))}
              <span className="text-sm text-white/60 ml-2">
                {storeData.rating} ({storeData.totalReviews} reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { name: "Home", path: "/" },
                { name: "Products", path: "/products" },
                { name: "Reviews", path: "/reviews" },
                { name: "About Us", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-white/60 text-sm hover:text-brand-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-400 shrink-0 mt-0.5" />
                <span className="text-white/60 text-sm">{storeData.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-400 shrink-0" />
                <a
                  href={`tel:${storeData.phone}`}
                  className="text-white/60 text-sm hover:text-brand-400 transition-colors"
                >
                  {storeData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-brand-400 shrink-0" />
                <span className="text-white/60 text-sm">
                  {storeData.timing.open} - {storeData.timing.close}
                </span>
              </li>
            </ul>
          </div>

          {/* Social & Map */}
          <div>
            <h3 className="font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex gap-3 mb-6">
              <a
                href={storeData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={storeData.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 text-sm hover:bg-brand-500 transition-colors"
            >
              <MapPin size={16} />
              Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Vishal Garments. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Made with ❤️ in Shikohabad, Uttar Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
}