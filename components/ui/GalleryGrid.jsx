import React from "react";
import { motion } from "framer-motion";

export default function GalleryGrid({ images, onImageClick }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          whileHover={{ scale: 1.02 }}
          onClick={() => onImageClick(image, index)}
          className={`relative overflow-hidden cursor-pointer group ${
            index % 5 === 0 ? "md:col-span-2 md:row-span-2" : ""
          }`}
        >
          <div
            className={`aspect-square overflow-hidden ${
              index % 5 === 0 ? "md:aspect-auto md:h-full" : ""
            }`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-medium">{image.caption}</p>
              <p className="text-white/70 text-xs uppercase tracking-wider mt-1">
                {image.category}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
