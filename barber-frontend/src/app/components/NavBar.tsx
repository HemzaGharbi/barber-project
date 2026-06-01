"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "Visits", href: "/visit" },
    { name: "Neu kunden registrieren", href: "/register" },
    { name: "Kunke Anmeldung", href: "/login" },
    { name: "Kunde Profile", href: "/points" },
    { name: "Bonus ", href: "/bonus" },
    { name: "Barber Login", href: "/barber-login" },
  ];

  return (
    <>
      <div className="flex items-center justify-between bg-gray-900 p-4 text-white md:hidden w-full fixed top-0 z-50 border-b border-amber-900/20">
        <span className="text-xl font-bold text-[#d4af37]">
          Ost Style Friseur ✂️
        </span>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-xl hover:bg-gray-800/80 transition-all duration-200 focus:outline-none z-50"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6 text-stone-400"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <div className="flex flex-col gap-1 py-1 px-2 justify-center items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]"></span>
            </div>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`
        fixed bottom-0 top-0 z-40 flex w-72 flex-col border-r border-amber-900/30 bg-gray-950 p-5 text-gray-200 transition-transform duration-300 ease-in-out md:translate-x-0
        ${isOpen ? "translate-x-0" : "max-md:-translate-x-full"}
        max-md:pt-24
      `}
      >
        <div className="mb-8 text-center max-md:hidden">
          <h1 className="text-2xl font-extrabold tracking-tight text-white">
            Ost Style Friseur <span className="text-[#d4af37]">✂️</span>
          </h1>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto">
          {menuItems.map((item, index) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-amber-950/40 text-[#d4af37] border-l-4 border-[#d4af37]"
                      : "text-stone-400 hover:bg-stone-900/50 hover:text-stone-100"
                  }`}
              >
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-stone-800/60 pt-4 space-y-1">
          <Link
            href="/barber-logout"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-2.5 text-sm font-medium text-red-400/80 transition-all duration-200 hover:bg-red-950/20 hover:text-red-400"
          >
            <span>Barber Logout</span>
          </Link>

          <Link
            href="/logout"
            onClick={() => setIsOpen(false)}
            className="flex w-full items-center gap-4 rounded-xl px-4 py-2.5 text-sm font-medium text-stone-400 transition-all duration-200 hover:bg-stone-900/60 hover:text-stone-200"
          >
            <span>Kunde Logout</span>
          </Link>
        </div>
      </aside>
    </>
  );
}
