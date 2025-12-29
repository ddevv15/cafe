import React from "react";
import { motion } from "framer-motion";

export default function MenuCategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-4">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className="relative px-6 py-3 text-sm md:text-base tracking-wide transition-colors duration-300"
        >
          <span
            className={`relative z-10 ${
              activeCategory === category
                ? "text-amber-700 font-medium"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            {category}
          </span>
          {activeCategory === category && (
            <motion.div
              layoutId="activeTab"
              className="absolute inset-0 bg-amber-100 rounded-full"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
