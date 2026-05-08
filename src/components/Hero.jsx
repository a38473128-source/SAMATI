"use client";

import { useEffect, useRef, useState } from "react";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default function HeroCard() {
  const [ref, visible] = useReveal();

  return (
    <section
      ref={ref}
      className="w-full px-4 md:px-10 py-10 bg-white"
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-xl bg-gradient-to-r from-blue-600 to-blue-800 text-white transition-all duration-700
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >

        <div className="grid grid-cols-1 md:grid-cols-2 items-center">

          {/* LEFT TEXT */}
          <div className="p-8 md:p-12 space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Discover the best products in one place
            </h1>

            <p className="text-blue-100 text-sm md:text-base">
              High quality electronics, accessories and new arrivals every week.
            </p>

            <div className="flex gap-3 pt-2">
              <button className="bg-white text-blue-700 px-5 py-2 rounded-lg font-medium hover:bg-slate-100 transition">
                Shop Now
              </button>

              <button className="border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-blue-700 transition">
                Explore
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="h-full">
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
              alt="hero"
              className="w-full h-full object-cover md:rounded-r-2xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}