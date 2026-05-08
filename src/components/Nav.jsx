"use client";

import "../app/globals.css";
import Link from "next/link";

import {
  ShoppingCart,
  Menu,
  Search,
  User,
  X,
  ChevronDown,
} from "lucide-react";

import { useState, useEffect, useRef } from "react";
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

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [search, setSearch] = useState("");

  const router = useRouter();

  const [navRef, navVisible] = useReveal();

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50 relative">

      {/* TOP NAV */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div
          ref={navRef}
          className={`flex items-center justify-between h-16 transition-all duration-700
          ${navVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        >

          {/* LOGO */}
          <div
            onClick={() => router.refresh()}
            className="text-2xl font-bold text-black cursor-pointer select-none"
          >
            samati<span style={{ color: "#2d66fc" }}>Shop</span>
          </div>

          {/* LINKS */}
          <div className="hidden md:flex items-center gap-8">

            {[
              { href: "/", label: "Accueil" },
              { href: "/nouveaux", label: "Nouveaux" },
              { href: "/populaire", label: "Populaire" },
              { href: "/contact", label: "Contact" },
            ].map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 hover:text-[#2d66fc] transition-all duration-500"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {item.label}
              </Link>
            ))}

            {/* CATEGORIES */}
            <button
              onClick={() => setCategoryOpen(!categoryOpen)}
              className="flex items-center gap-1 text-gray-700 hover:text-[#2d66fc]"
            >
              Categories
              <ChevronDown
                size={18}
                className={`transition-transform duration-200 ${
                  categoryOpen ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* SEARCH */}
          <div
            className={`hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-[300px]
            transition-all duration-700
            ${navVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Search size={18} className="text-black" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none px-2 w-full text-sm text-black"
            />
          </div>

          {/* ICONS */}
          <div className="flex items-center gap-4">
            <User className="text-gray-700 hover:text-[#2d66fc] cursor-pointer" />
            <ShoppingCart className="text-gray-700 hover:text-[#2d66fc] cursor-pointer" />

            <button onClick={() => setOpen(!open)} className="md:hidden">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* MEGA MENU */}
      <div
        className={`absolute left-0 top-16 w-full bg-white border-t shadow-lg z-40
        transition-all duration-500 ease-out
        ${
          categoryOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* PHONES */}
          <div>
            <h3 className="font-bold mb-3 text-[#2d66fc]">Phones</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/category/iphone">iPhone</Link></li>
              <li><Link href="/category/samsung">Samsung</Link></li>
              <li><Link href="/category/xiaomi">Xiaomi</Link></li>
            </ul>
          </div>

          {/* LAPTOPS */}
          <div>
            <h3 className="font-bold mb-3 text-[#2d66fc]">Laptops</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/category/macbook">MacBook</Link></li>
              <li><Link href="/category/hp">HP</Link></li>
              <li><Link href="/category/dell">Dell</Link></li>
            </ul>
          </div>

          {/* AUDIO */}
          <div>
            <h3 className="font-bold mb-3 text-[#2d66fc]">Audio</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/category/headphones">Headphones</Link></li>
              <li><Link href="/category/earbuds">Earbuds</Link></li>
              <li><Link href="/category/speakers">Speakers</Link></li>
            </ul>
          </div>

          {/* ACCESSORIES */}
          <div>
            <h3 className="font-bold mb-3 text-[#2d66fc]">Accessories</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link href="/category/chargers">Chargers</Link></li>
              <li><Link href="/category/cables">Cables</Link></li>
              <li><Link href="/category/cases">Cases</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* BACKDROP */}
      {categoryOpen && (
        <div
          onClick={() => setCategoryOpen(false)}
          className="fixed inset-0 bg-black/10 z-10"
        />
      )}

      {/* MOBILE SEARCH */}
      <div className="pb-4 lg:hidden px-4">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none px-2 w-full text-sm"
          />
        </div>
      </div>

    </nav>
  );
}