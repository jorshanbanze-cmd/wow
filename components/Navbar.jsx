"use client";
import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (label) => {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 100);
  };

  const navItems = [
    { path: "/", label: "Home" },
    {
      path: "/zayarat-packages",
      label: "Zayarat Packages",
      dropdown: [
        { path: "/zayarat-packages/rajab", label: "13 Rajab" },
        { path: "/zayarat-packages/airbyfatima", label: "IRAN By Air Ayam e Fatmiyah" },
        { path: "/zayarat-packages/iraniraqbyair", label: "IRAN IRAQ by Air" },
        { path: "/zayarat-packages/iraq-ayyam-e-fatimah", label: "IRAQ Ayyam e Fatima" },
        { path: "/zayarat-packages/iraqbyaireconomy", label: "IRAQ By Air Economy" },
        { path: "/zayarat-packages/iraqbyairStandard", label: "IRAQ By Air Standard" },
      ],
    },
    {
      path: "/ashur/arbyenn",
      label: "Ashur/Arbaeen",
      dropdown: [
        { path: "/zayarat-packages/ashur-package", label: "Ashur Package" },
        { path: "/zayarat-packages/arbaeen-2026", label: "Arbaeen 2026" },
      ],
    },
    { path: "/umrah", label: "Umrah" },
    { path: "/visas", label: "Visas" },
    { path: "/iran-tourism", label: "Iran Tourism" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact Us" },
  ];

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/95 backdrop-blur-md" : "bg-black/80"
      }`}
    >
      <div className="w-full px-8 lg:px-16">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <Link href="/">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-400 rounded-xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">☪️</span>
              </div>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Karwane Voice</h1>
              <p className="text-xs text-green-500 font-bold tracking-widest">SERVICES</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 relative">
            {navItems.map((item) => (
              <div
                key={item.path}
                className="relative group flex items-center"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                {item.dropdown ? (
                  <>
                    <button
                      onClick={() => router.push(item.path)}
                      className={`relative px-4 py-3 text-base font-medium transition-all duration-300 flex items-center gap-1 ${
                        pathname.startsWith(item.path)
                          ? "text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                          dropdownOpen === item.label ? "rotate-180" : ""
                        }`}
                      />
                      {pathname.startsWith(item.path) && (
                        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-green-500"></span>
                      )}
                    </button>

                    {/* Dropdown */}
                    {dropdownOpen === item.label && (
                      <div
                        className="absolute left-0 top-full bg-black/95 rounded-xl shadow-lg mt-2 py-2 w-56"
                        onMouseEnter={() => clearTimeout(timeoutRef.current)}
                        onMouseLeave={handleMouseLeave}
                      >
                        {item.dropdown.map((sub) => (
                          <Link key={sub.path} href={sub.path}>
                            <div
                              className={`px-4 py-2 text-sm text-gray-200 hover:bg-green-500 hover:text-black transition-all duration-300 ${
                                pathname === sub.path ? "bg-green-600 text-white" : ""
                              }`}
                            >
                              {sub.label}
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.path}>
                    <button
                      className={`relative px-6 py-3 text-base font-medium transition-all duration-300 ${
                        pathname === item.path
                          ? "text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      {item.label}
                      {pathname === item.path && (
                        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-green-500"></span>
                      )}
                    </button>
                  </Link>
                )}
              </div>
            ))}
            <Link href="/contact">
              <button className="ml-4 px-8 py-3 bg-green-500 text-black font-bold text-base rounded-xl hover:bg-green-400 transform hover:scale-105 transition-all duration-300">
                Contact Us
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-3 rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
