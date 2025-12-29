import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowRight, Quote } from "lucide-react";
import HeroSection from "../components/ui/HeroSection";
import FeaturedDishes from "../components/ui/FeaturedDishes";
import { siteConfig } from "../components/data/siteConfig";
import { featuredDishes } from "../components/data/menuData";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection
        title={siteConfig.name}
        tagline={siteConfig.tagline}
        ctaText="Reserve a Table"
        ctaLink="Reservations"
        secondaryCta="View Menu"
        secondaryLink="Menu"
      />

      {/* About Preview Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
                Our Story
              </span>
              <h2
                className="text-4xl md:text-5xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                A Tradition of Excellence
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                {siteConfig.description}
              </p>
              <p className="text-stone-500 leading-relaxed mb-8">
                Every dish tells a story—of carefully sourced ingredients,
                time-honored techniques, and an unwavering commitment to
                creating memorable dining experiences.
              </p>
              <Link
                to={createPageUrl("About")}
                className="inline-flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors group"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800"
                alt="Restaurant interior"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-8 -left-8 bg-amber-600 text-white p-8 max-w-xs hidden md:block">
                <Quote className="w-8 h-8 mb-4 opacity-50" />
                <p className="font-light italic">
                  "Fine dining isn't about fancy food; it's about creating
                  moments that linger in memory."
                </p>
                <p className="mt-4 text-sm font-medium">— Chef Marie Laurent</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <FeaturedDishes dishes={featuredDishes} />

      {/* Reservation CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920"
            alt="Restaurant ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">
              Join Us
            </span>
            <h2
              className="text-4xl md:text-6xl font-light text-white mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Reserve Your Experience
            </h2>
            <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
              Whether it's an intimate dinner for two or a celebration with
              friends, we're here to make it unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={createPageUrl("Reservations")}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white font-medium tracking-wide transition-all"
                >
                  Book a Table
                </motion.button>
              </Link>
              <a href={`tel:${siteConfig.phone}`}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 border border-white/40 text-white font-medium tracking-wide hover:bg-white/10 transition-all"
                >
                  Call Us: {siteConfig.phone}
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
              Glimpse Inside
            </span>
            <h2
              className="text-4xl md:text-5xl font-light text-stone-800 mt-4 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Gallery
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400",
              "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400",
              "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400",
            ].map((src, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="aspect-square overflow-hidden"
              >
                <img
                  src={src}
                  alt="Gallery preview"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to={createPageUrl("Gallery")}
              className="inline-flex items-center gap-2 text-amber-600 font-medium hover:text-amber-700 transition-colors group"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
