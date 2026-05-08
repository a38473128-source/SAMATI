"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/* ✅ Scroll Reveal Hook */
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

export default function Footer() {
  const router = useRouter();

  const [footerRef, footerVisible] = useReveal();

  return (
    <footer
      ref={footerRef}
      className="w-full bg-blue-800 text-white mt-10"
    >

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* ABOUT */}
        <div
          className={`transition-all duration-700
          ${footerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <h2 className="text-lg font-bold mb-3">Abdessamad Shop</h2>
          <p className="text-sm text-slate-200">
            Best place to find modern products with great prices and quality.
          </p>
        </div>

        {/* CONTACT */}
        <div
          className={`transition-all duration-700 delay-150
          ${footerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <h3 className="text-md font-semibold mb-3">Contact</h3>
          <ul className="text-sm text-slate-200 space-y-2">
            <li>📍 Marrakech, Morocco</li>
            <li>📞 +212 600 000 000</li>
            <li>✉️ contact@shop.com</li>
          </ul>
        </div>

        {/* LINKS */}
        <div
          className={`transition-all duration-700 delay-300
          ${footerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <h3 className="text-md font-semibold mb-3">Quick Links</h3>
          <ul className="text-sm space-y-2 text-slate-200">

            <li
              className="cursor-pointer hover:text-white transition"
              onClick={() => router.push("/")}
            >
              Home
            </li>

            <li
              className="cursor-pointer hover:text-white transition"
              onClick={() => router.push("/products")}
            >
              Products
            </li>

            <li
              className="cursor-pointer hover:text-white transition"
              onClick={() => router.push("/contact")}
            >
              Contact
            </li>

          </ul>
        </div>

      </div>

      {/* 🌍 MAP */}
      <div
        className={`w-full px-6 pb-8 transition-all duration-700 delay-500
        ${footerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      >
        <div className="max-w-6xl mx-auto rounded-xl overflow-hidden shadow-lg">

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27176.008450872036!2d-8.032749522156385!3d31.63382145727833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee91ed2d03fd%3A0xf67769472c5b1aa5!2sLa%20Trattoria%20Marrakech!5e0!3m2!1sfr!2sma!4v1778251249072!5m2!1sfr!2sma"
            className="w-full h-[250px] md:h-[350px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div
        className={`border-t border-blue-700 text-center py-4 text-xs text-slate-300 transition-all duration-700 delay-700
        ${footerVisible ? "opacity-100" : "opacity-0"}`}
      >
        © {new Date().getFullYear()} Abdessamad Shop. All rights reserved.
      </div>

    </footer>
  );
}