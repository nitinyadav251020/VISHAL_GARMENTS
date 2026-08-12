"use client";

import { X, Minus, Plus, Trash2, ShoppingBag, Phone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import storeData from "@/data/store.json";

export default function CartDrawer() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();

  const handleWhatsAppOrder = () => {
    const itemsText = cartItems
      .map(
        (item) =>
          `• ${item.name} (${item.quantity} × ₹${item.price.toLocaleString(
            "en-IN"
          )})`
      )
      .join("\n");
    const message = encodeURIComponent(
      `Hello ${storeData.name}! I'd like to order:\n\n${itemsText}\n\nTotal: ₹${cartTotal.toLocaleString(
        "en-IN"
      )}`
    );
    window.open(`${storeData.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[70] shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
              <ShoppingBag size={20} />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-dark-900">
                Your Bag
              </h2>
              <p className="text-xs text-gray-500">
                {cartCount} {cartCount === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-dark-900 cursor-pointer"
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-gray-300" />
            </div>
            <h3 className="font-semibold text-dark-900 text-lg">
              Your bag is empty
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Add some products to get started!
            </p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="mt-6 btn-primary"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3 rounded-xl bg-gray-50"
                >
                  {/* Image */}
                  <div
                    className="w-20 h-24 rounded-lg bg-cover bg-center shrink-0"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-medium text-sm text-dark-900 line-clamp-1">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.category}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-dark-900 hover:border-brand-400 hover:text-brand-600 transition-colors cursor-pointer"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-dark-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-dark-900 hover:border-brand-400 hover:text-brand-600 transition-colors cursor-pointer"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-bold text-brand-600 text-sm">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 px-6 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-sm">Subtotal</span>
                <span className="font-bold text-dark-900 text-lg">
                  ₹{cartTotal.toLocaleString("en-IN")}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Delivery charges may apply. Contact us for exact pricing.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleWhatsAppOrder}
                  className="flex-1 btn-gold"
                >
                  Order on WhatsApp
                </button>
                <a
                  href={`tel:${storeData.phone}`}
                  className="w-12 h-12 rounded-full bg-dark-900 text-white flex items-center justify-center hover:bg-brand-500 transition-colors"
                  aria-label="Call to order"
                >
                  <Phone size={20} />
                </a>
              </div>
              <button
                onClick={clearCart}
                className="w-full text-center text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}