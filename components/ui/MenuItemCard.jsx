import React from "react";
import { motion } from "framer-motion";
import { Leaf, Wheat } from "lucide-react";

export default function MenuItemCard({ item, onClick }) {
  const tagIcons = {
    vegetarian: <Leaf className="w-3.5 h-3.5" />,
    "gluten-free": <Wheat className="w-3.5 h-3.5" />,
  };

  const tagColors = {
    vegetarian: "bg-green-100 text-green-700",
    "gluten-free": "bg-amber-100 text-amber-700",
    signature: "bg-rose-100 text-rose-700",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-medium text-stone-800 group-hover:text-amber-700 transition-colors">
            {item.name}
          </h3>
          <span className="text-amber-600 font-semibold text-lg">
            ${item.price}
          </span>
        </div>

        <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {item.description}
        </p>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ${
                  tagColors[tag] || "bg-stone-100 text-stone-600"
                }`}
              >
                {tagIcons[tag]}
                {tag.charAt(0).toUpperCase() + tag.slice(1)}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
