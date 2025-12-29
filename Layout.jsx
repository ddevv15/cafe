import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { siteConfig } from "./components/data/siteConfig";
import StickyMobileCTA from "./components/ui/StickyMobileCTA";

export default function Layout({ children, currentPageName }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", page: "Home" },
    { name: "Menu", page: "Menu" },
    { name: "Reservations", page: "Reservations" },
    { name: "Gallery", page: "Gallery" },
    { name: "About", page: "About" },
    { name: "Location", page: "Location" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const isHome = currentPageName === "Home";

  return (
    <div className="min-h-screen flex flex-col">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Inter:wght@300;400;500;600&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || !isHome
            ? "bg-white/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            to={createPageUrl("Home")}
            className={`text-2xl font-light tracking-tight transition-colors ${
              isScrolled || !isHome ? "text-stone-800" : "text-white"
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.page}
                to={createPageUrl(link.page)}
                className={`text-sm tracking-wide transition-colors hover:text-amber-600 ${
                  currentPageName === link.page
                    ? "text-amber-600 font-medium"
                    : isScrolled || !isHome
                    ? "text-stone-600"
                    : "text-white/90"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to={createPageUrl("Reservations")}
              className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-sm tracking-wide transition-colors"
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled || !isHome ? "text-stone-800" : "text-white"
            }`}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-stone-100 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    className={`block text-lg ${
                      currentPageName === link.page
                        ? "text-amber-600 font-medium"
                        : "text-stone-600"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to={createPageUrl("Reservations")}
                  className="block w-full py-3 bg-amber-600 text-white text-center font-medium mt-4"
                >
                  Reserve a Table
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <h3
                className="text-3xl font-light mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {siteConfig.name}
              </h3>
              <p className="text-stone-400 leading-relaxed max-w-md">
                {siteConfig.description}
              </p>
              <div className="flex gap-4 mt-6">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-medium uppercase tracking-wider mb-4 text-stone-400">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {navLinks.slice(0, 4).map((link) => (
                  <li key={link.page}>
                    <Link
                      to={createPageUrl(link.page)}
                      className="text-stone-300 hover:text-amber-500 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-sm font-medium uppercase tracking-wider mb-4 text-stone-400">
                Contact
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-2 text-stone-300 hover:text-amber-500 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-2 text-stone-300 hover:text-amber-500 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-stone-300">
                  <MapPin className="w-4 h-4 mt-1 shrink-0" />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.zip}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-stone-500 text-sm">
              © {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
            <div className="flex gap-6 text-sm text-stone-500">
              <a href="#" className="hover:text-stone-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-stone-300 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <StickyMobileCTA />

      {/* Add bottom padding for mobile CTA */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
