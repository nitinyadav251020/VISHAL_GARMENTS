"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Instagram, MessageCircle } from "lucide-react";
import storeData from "@/data/store.json";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In the future, this will POST to the Python backend
    // const response = await fetch("/api/contact", { method: "POST", body: JSON.stringify(formData) });
    setSubmitted(true);
    setFormData({ name: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    storeData.mapCode
  )}`;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container-page">
        <ScrollReveal className="text-center mb-12">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Get in Touch
          </p>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">
            We'd love to hear from you. Reach out anytime!
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <ScrollReveal>
            <div className="space-y-4">
              <div className="card card-hover p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900">Phone</h3>
                  <a
                    href={`tel:${storeData.phone}`}
                    className="text-gray-500 text-sm mt-1 hover:text-brand-600 transition-colors"
                  >
                    {storeData.phone}
                  </a>
                </div>
              </div>

              <div className="card card-hover p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900">Address</h3>
                  <p className="text-gray-500 text-sm mt-1">{storeData.address}</p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 text-sm mt-2 inline-block hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="card card-hover p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900">Opening Hours</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {storeData.timing.open} - {storeData.timing.close}
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">Open Daily</p>
                </div>
              </div>

              <div className="card card-hover p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                  <Instagram size={22} />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-900">Social Media</h3>
                  <div className="flex gap-3 mt-2">
                    <a
                      href={storeData.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-gray-600 text-sm hover:bg-brand-50 hover:text-brand-600 transition-colors"
                    >
                      <Instagram size={16} />
                      Instagram
                    </a>
                    <a
                      href={storeData.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-gray-600 text-sm hover:bg-green-50 hover:text-green-600 transition-colors"
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal delay={100}>
            <div className="card p-6 sm:p-8">
              <h3 className="text-xl font-bold text-dark-900 mb-6">
                Send us a Message
              </h3>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-700 text-sm">
                  Thank you! Your message has been received. We'll get back to
                  you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter your phone number"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="How can we help you?"
                    className="input-field resize-none"
                  />
                </div>

                <button type="submit" className="btn-gold w-full">
                  <Send size={18} />
                  Send Message
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}