"use client";

import { useState } from "react";
import { Clock, TrendingUp } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const days = [
  { name: "Mon", label: "Monday" },
  { name: "Tue", label: "Tuesday" },
  { name: "Wed", label: "Wednesday" },
  { name: "Thu", label: "Thursday" },
  { name: "Fri", label: "Friday" },
  { name: "Sat", label: "Saturday" },
  { name: "Sun", label: "Sunday" },
];

// Popular times data (0-100% busy level for each hour)
const popularTimes = {
  Mon: [10, 15, 20, 30, 45, 60, 75, 85, 90, 80, 65, 50, 40, 30, 25, 20],
  Tue: [10, 15, 20, 30, 45, 60, 75, 85, 90, 80, 65, 50, 40, 30, 25, 20],
  Wed: [10, 15, 20, 30, 45, 60, 75, 85, 90, 80, 65, 50, 40, 30, 25, 20],
  Thu: [10, 15, 20, 30, 45, 60, 75, 85, 90, 80, 65, 50, 40, 30, 25, 20],
  Fri: [15, 20, 25, 35, 50, 65, 80, 90, 95, 85, 70, 55, 45, 35, 30, 25],
  Sat: [20, 25, 30, 40, 55, 70, 85, 95, 100, 90, 75, 60, 50, 40, 35, 30],
  Sun: [15, 20, 25, 35, 50, 65, 80, 90, 95, 85, 70, 55, 45, 35, 30, 25],
};

const hours = ["9AM", "10AM", "11AM", "12PM", "1PM", "2PM", "3PM", "4PM", "5PM", "6PM", "7PM", "8PM", "9PM"];

export default function PopularTimes() {
  const [activeDay, setActiveDay] = useState("Sat");

  const getBusyLabel = (value) => {
    if (value >= 80) return "Very Busy";
    if (value >= 60) return "Busy";
    if (value >= 40) return "Moderate";
    return "Quiet";
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-page">
        <ScrollReveal className="text-center mb-12">
          <p className="text-brand-600 font-semibold text-sm uppercase tracking-wider mb-2">
            Best Time to Visit
          </p>
          <h2 className="section-title">Popular Times</h2>
          <p className="section-subtitle">
            Plan your visit when it's less crowded
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="card p-6 sm:p-8 max-w-4xl mx-auto">
            {/* Day Selector */}
            <div className="flex flex-wrap gap-2 mb-8">
              {days.map((day) => (
                <button
                  key={day.name}
                  onClick={() => setActiveDay(day.name)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeDay === day.name
                      ? "bg-dark-900 text-white shadow-soft"
                      : "bg-gray-50 text-gray-600 hover:bg-brand-50 hover:text-brand-600"
                  }`}
                >
                  {day.name}
                </button>
              ))}
            </div>

            {/* Chart */}
            <div className="flex items-end gap-1.5 sm:gap-2 h-40 sm:h-48">
              {popularTimes[activeDay].map((value, index) => (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center gap-2 group"
                >
                  <div className="relative w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        value >= 80
                          ? "bg-red-400"
                          : value >= 60
                          ? "bg-brand-400"
                          : value >= 40
                          ? "bg-brand-300"
                          : "bg-brand-200"
                      } group-hover:opacity-80`}
                      style={{ height: `${value}%` }}
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-dark-900 text-white text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                      {getBusyLabel(value)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Hour Labels */}
            <div className="flex gap-1.5 sm:gap-2 mt-2">
              {hours.map((hour, index) => (
                <div
                  key={index}
                  className="flex-1 text-center text-[10px] sm:text-xs text-gray-400"
                >
                  {hour}
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded bg-brand-200" /> Quiet
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded bg-brand-300" /> Moderate
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded bg-brand-400" /> Busy
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <span className="w-3 h-3 rounded bg-red-400" /> Very Busy
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
              <Clock size={16} className="text-brand-500" />
              Store hours: 9:00 AM - 9:00 PM
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}