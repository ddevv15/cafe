import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Leaf, Wheat, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DishDetailModal({ dish, isOpen, onClose }) {
  if (!dish) return null;

  const tagIcons = {
    vegetarian: <Leaf className="w-4 h-4" />,
    "gluten-free": <Wheat className="w-4 h-4" />,
    signature: <Star className="w-4 h-4" />,
  };

  const tagColors = {
    vegetarian: "bg-green-100 text-green-700",
    "gluten-free": "bg-amber-100 text-amber-700",
    signature: "bg-rose-100 text-rose-700",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative max-w-2xl w-full max-h-[90vh] bg-white overflow-auto shadow-2xl rounded-lg"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <X className="w-5 h-5 text-stone-600" />
              </button>

              <div className="flex flex-col md:flex-row h-full md:h-auto">
                {/* Image */}
                <div className="md:w-1/2 aspect-square md:aspect-auto">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <span className="text-amber-600 text-sm tracking-[0.2em] uppercase mb-2">
                    {dish.category}
                  </span>
                  <h2
                    className="text-3xl font-light text-stone-800 mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {dish.name}
                  </h2>
                  <p className="text-2xl text-amber-600 font-medium mb-6">
                    ${dish.price}
                  </p>

                  <p className="text-stone-600 leading-relaxed mb-6">
                    {dish.description}
                  </p>

                  {dish.tags && dish.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-8">
                      {dish.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-full ${
                            tagColors[tag] || "bg-stone-100 text-stone-600"
                          }`}
                        >
                          {tagIcons[tag]}
                          {tag.charAt(0).toUpperCase() + tag.slice(1)}
                        </span>
                      ))}
                    </div>
                  )}

                  <Button
                    onClick={onClose}
                    className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 rounded-none"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
