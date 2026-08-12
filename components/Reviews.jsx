"use client";

import { useState } from "react";
import { Star, BadgeCheck, Quote } from "lucide-react";
import reviewsData from "@/data/reviews.json";
import ScrollReveal from "./ScrollReveal";

export default function Reviews({ limit = null, showSectionTitle = true }) {
  const [visibleCount, setVisibleCount] = useState(limit || 6);

  const visibleReviews = reviewsData.reviews.slice(0, visibleCount);

  return (
    <section className="py-20 bg-white">
      <div className="container-page">
        {showSectionTitle && (
          <ScrollReveal className="text-center mb-12">
            <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
              Testimonials
            </p>
            <h2 className="section-title">Customer Reviews</h2>
            <p className="section-subtitle">
              What our customers say about us
            </p>
          </ScrollReveal>
        )}

        {/* Overall Rating Summary */}
        <ScrollReveal className="mb-12">
          <div className="card p-8 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              {/* Big Rating */}
              <div className="text-center">
                <div className="text-6xl font-extrabold text-dark-900">
                  {reviewsData.overallRating}
                </div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={
                        i < Math.floor(reviewsData.overallRating)
                          ? "text-brand-400 fill-brand-400"
                          : "text-gray-200 fill-gray-200"
                      }
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {reviewsData.totalReviews} reviews
                </p>
              </div>

              {/* Distribution Bars */}
              <div className="flex-1 w-full space-y-2">
                {reviewsData.distribution.map((dist) => (
                  <div key={dist.stars} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-8 shrink-0">
                      {dist.stars} ★
                    </span>
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-400 rounded-full transition-all duration-500"
                        style={{ width: `${dist.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-8 text-right shrink-0">
                      {dist.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleReviews.map((review, index) => (
            <ScrollReveal key={review.id} delay={index * 50}>
              <div className="card card-hover p-6 h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={
                          i < review.rating
                            ? "text-brand-400 fill-brand-400"
                            : "text-gray-200 fill-gray-200"
                        }
                      />
                    ))}
                  </div>
                  <Quote size={20} className="text-brand-200" />
                </div>

                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-semibold text-sm">
                    {review.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-dark-900 text-sm">
                        {review.name}
                      </span>
                      {review.verified && (
                        <BadgeCheck size={14} className="text-green-500" />
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{review.date}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* More Reviews Button */}
        {visibleCount < reviewsData.reviews.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount(visibleCount + 3)}
              className="btn-outline"
            >
              More Reviews
            </button>
          </div>
        )}
      </div>
    </section>
  );
}