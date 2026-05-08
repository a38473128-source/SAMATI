"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";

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
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default function Nouveaux() {
  const [products, setProducts] = useState([]);
  const router = useRouter();

  const [sectionRef, sectionVisible] = useReveal();

  useEffect(() => {
    async function getData() {
      const res = await fetch("/api/nauveaux");
      const data = await res.json();
      setProducts(data);
    }

    getData();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full px-4 md:px-10 py-8 bg-gradient-to-b from-white to-slate-50"
    >

      {/* TITLE */}
      <div
        className={`mb-5 transition-all duration-700
        ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
          Nouveaux arrivants
        </h2>
        <p className="text-slate-600 text-sm">
          Derniers produits ajoutés
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {products?.map((p, i) => (
          <div
            key={p._id}
            className={`group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-700 flex flex-col hover:-translate-y-1
            ${sectionVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"}`}
            style={{
              transitionDelay: `${i * 100}ms`,
            }}
          >

            {/* IMAGE (OPTIMIZED) */}
            <div className="h-[160px] relative overflow-hidden bg-slate-100">

              <Image
                src={
                  p.images?.[0]?.url ||
                  "https://via.placeholder.com/300"
                }
                alt={p.images?.[0]?.alt || p.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                priority={i < 3}
              />

            </div>

            {/* CONTENT */}
            <div className="p-3 flex flex-col gap-1 flex-1">
              <h3 className="text-sm font-medium text-slate-900 line-clamp-1 group-hover:text-blue-600">
                {p.title}
              </h3>

              <p className="text-xs text-slate-500 line-clamp-2">
                {p.description}
              </p>

              <p className="text-blue-600 font-bold text-sm mt-1">
                ${p.price}
              </p>

              <div className="mt-auto">
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-[2px] rounded-full">
                  Nouveau
                </span>
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* BUTTON */}
      <div
        className={`flex justify-center mt-8 transition-all duration-700
        ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        <button
          onClick={() => router.push("/products")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Afficher tout
        </button>
      </div>

    </section>
  );
}