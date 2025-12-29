import React, { useState } from "react";
import { motion } from "framer-motion";
import GalleryGrid from "../components/ui/GalleryGrid";
import LightboxOverlay from "../components/ui/LightboxOverlay";
import {
  galleryImages,
  galleryCategories,
} from "../components/data/galleryData";

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filteredImages =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  const handleImageClick = (image, index) => {
    const globalIndex = galleryImages.findIndex((img) => img.id === image.id);
    setCurrentImageIndex(globalIndex);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-white">
      {/* Page Header */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
              Visual Journey
            </span>
            <h1
              className="text-5xl md:text-6xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Gallery
            </h1>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              A glimpse into our world—from the kitchen to the table, every
              moment is crafted with care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 border-b border-stone-100 sticky top-[72px] bg-white z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {galleryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-5 py-2.5 text-sm tracking-wide transition-all rounded-full ${
                  activeFilter === category
                    ? "bg-amber-600 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <GalleryGrid
            images={filteredImages}
            onImageClick={handleImageClick}
          />
        </div>
      </section>

      {/* Lightbox */}
      <LightboxOverlay
        images={galleryImages}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}


