"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, LayoutDashboard, LogOut, User } from "lucide-react";
import Link from 'next/link';
import Button from '../ui/Button';
import { useSession, signOut } from 'next-auth/react';

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/my-bookings", label: "My Bookings" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <nav className="container mx-auto flex items-center justify-between h-16 md:h-20 px-6 md:px-24">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group transition-transform active:scale-95">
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
                  pathname === link.href ? "heading-text-transprent" : "text-gray-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
{session?.user ? (
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 focus:outline-none"
              >
                <div className="w-10 h-10 ring-2 ring-primary/20 rounded-full overflow-hidden hover:ring-primary/50 transition-all">
                  <img 
                    className="w-full h-full object-cover" 
                    src={session.user?.image || session.user?.photo || "https://ui-avatars.com/api/?name=User"} 
                    alt="profile"
                  />
                </div>
              </button>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-xl py-2 z-50"
                  >
                    <div className="px-4 py-3 border-b border-gray-50 mb-1">
                      <p className="text-sm font-bold text-gray-900 truncate">{session.user?.name}</p>
                      <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                    </div>
                    
                    <Link href="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <LayoutDashboard className="w-4 h-4 text-gray-400" />
                      Dashboard
                    </Link>
                    
                    <Link href="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <User className="w-4 h-4 text-gray-400" />
                      My Profile
                    </Link>

                    <button 
                      onClick={() => signOut()}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link href="/login">
                <Button btnName={'bg-outline'} className="px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button btnName={'btn-primary'} className="px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-md transition-all duration-300">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 rounded-lg bg-gray-50 text-gray-900 focus:outline-none"
          onClick={() => setMobileOpen(!mobileOpen)}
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
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="py-8 px-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-lg font-bold ${pathname === link.href ? "text-blue-600" : "text-gray-900"}`}
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-gray-100" />
              {session ? (
                 <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button btnName={'btn-primary'} className="w-full py-4 rounded-xl text-white font-bold text-lg">
                      Go to Dashboard
                    </Button>
                 </Link>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button btnName={'btn-primary'} className="w-full py-4 rounded-xl text-white font-bold text-lg">
                    Get Started
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;