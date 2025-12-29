import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function FeaturedDishes({ dishes }) {
  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
            Chef's Selection
          </span>
          <h2
            className="text-4xl md:text-5xl font-light text-stone-800 mt-4 tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Signature Dishes
          </h2>
          <div className="w-16 h-px bg-amber-600 mx-auto mt-6" />
        </motion.div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden bg-white shadow-sm">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-amber-600 text-white text-xs px-3 py-1 tracking-wider uppercase flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Signature
                  </span>
                </div>
              </div>
              <div className="pt-5">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-medium text-stone-800">
                    {dish.name}
                  </h3>
                  <span className="text-amber-600 font-medium">
                    ${dish.price}
                  </span>
                </div>
                <p className="text-stone-500 text-sm mt-2 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
