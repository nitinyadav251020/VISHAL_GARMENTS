import { MapPin, Phone, Clock, Instagram, Truck, Car, Store } from "lucide-react";
import storeData from "@/data/store.json";

const serviceIcons = {
  "In-store shopping": Store,
  "Kerbside pickup": Car,
  "Delivery": Truck,
};

export default function StoreInfo() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    storeData.mapCode
  )}`;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Card */}
          <div className="card card-hover p-8">
            <h3 className="text-xl font-bold text-dark-900 mb-6">Store Information</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark-900 text-sm">Address</p>
                  <p className="text-gray-500 text-sm mt-1">{storeData.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark-900 text-sm">Phone</p>
                  <a
                    href={`tel:${storeData.phone}`}
                    className="text-gray-500 text-sm mt-1 hover:text-brand-600 transition-colors"
                  >
                    {storeData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark-900 text-sm">Opening Hours</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {storeData.timing.open} - {storeData.timing.close}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">Open Daily</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="font-semibold text-dark-900 text-sm">Instagram</p>
                  <a
                    href={storeData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 text-sm mt-1 hover:text-brand-600 transition-colors"
                  >
                    @rao_suraj_yadav_001
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Services Card */}
          <div className="card card-hover p-8">
            <h3 className="text-xl font-bold text-dark-900 mb-6">Services</h3>
            <div className="space-y-4">
              {storeData.services.map((service) => {
                const Icon = serviceIcons[service] || Store;
                return (
                  <div
                    key={service}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 hover:bg-brand-50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-white shadow-soft text-brand-600 flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium text-dark-900 text-sm">{service}</span>
                  </div>
                );
              })}
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold w-full mt-6"
            >
              <MapPin size={18} />
              Get Directions
            </a>
          </div>

          {/* Map Card */}
          <div className="card card-hover overflow-hidden">
            <div
              className="h-64 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=3540&auto=format&fit=crop')",
              }}
            />
            <div className="p-8">
              <h3 className="text-xl font-bold text-dark-900 mb-2">Visit Our Store</h3>
              <p className="text-gray-500 text-sm mb-4">{storeData.address}</p>
              <p className="text-gray-400 text-xs mb-6">
                Plus Code: {storeData.mapCode}
              </p>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}