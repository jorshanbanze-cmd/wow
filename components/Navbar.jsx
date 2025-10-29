"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-black text-white px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-bold">Karwane Aima</h1>
      <div className="hidden md:flex gap-6">
        <Link href="/">Home</Link>
        <Link href="/zayarat-packages">Zayarat Packages</Link>
        <Link href="/umrah">Umrah</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-white"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-gray-900 flex flex-col items-center gap-4 py-6 md:hidden">
          <Link href="/">Home</Link>
          <Link href="/zayarat-packages">Zayarat Packages</Link>
          <Link href="/umrah">Umrah</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
      )}
    </nav>
  );
}
