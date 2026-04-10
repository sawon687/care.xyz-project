"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart } from "lucide-react";
import Link from 'next/link';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/my-bookings", label: "My Bookings" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="container mx-auto flex items-center justify-between h-16 md:h-20 px-24">
        
        {/* Logo Section */}
        <Link href="/" className="flex  items-center gap-2 group transition-transform active:scale-95">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary shadow-blue-200 shadow-lg">
            <Heart className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-gray-900">
            Care<span className="heading-text-transprent">.xyz</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-all duration-200 hover:heading-text-transprent relative py-1 ${
                  pathname === link.href
                    ? "heading-text-transprent after:content-[''] after:absolute "
                    : "text-gray-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/login">
            <button className="px-6 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-bold shadow-md  bg-primay hover:shadow-blue-200 transition-all duration-300 active:scale-95">
              Get Started
            </button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg bg-gray-50 text-gray-900 focus:outline-none transition-colors hover:bg-gray-100"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="container mx-auto py-8 px-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-lg font-bold transition-colors ${
                    pathname === link.href ? "text-blue-600" : "text-gray-900"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-100" />
              <Link href="/login" onClick={() => setMobileOpen(false)}>
                <button className="w-full py-4 rounded-xl bg-blue-600 text-white font-bold text-lg shadow-lg shadow-blue-100 active:scale-[0.98] transition-transform">
                  Get Started
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;