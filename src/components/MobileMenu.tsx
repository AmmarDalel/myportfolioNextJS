"use client";

import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

type NavItem = { href: string; label: string };

type Props = {
  items: NavItem[];
  openLabel: string;
  closeLabel: string;
};

export default function MobileMenu({ items, openLabel, closeLabel }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? closeLabel : openLabel}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className="inline-flex size-11 items-center justify-center rounded-full text-gray-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-orange-500"
      >
        {isOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>

      <div
        id={menuId}
        hidden={!isOpen}
        className="absolute inset-x-4 top-full z-50 mt-2 rounded-2xl border border-white/10 bg-gray-900/95 p-2 shadow-2xl shadow-black/50 backdrop-blur"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-3 text-gray-200 transition-colors hover:bg-white/5 hover:text-orange-400"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
