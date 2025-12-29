import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuCategoryTabs from "../components/ui/MenuCategoryTabs";
import MenuItemCard from "../components/ui/MenuItemCard";
import DishDetailModal from "../components/ui/DishDetailModal";
import { menuCategories, menuItems } from "../components/data/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Starters");
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-stone-50">
      {/* Page Header */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
              Culinary Delights
            </span>
            <h1
              className="text-5xl md:text-6xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Menu
            </h1>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              Each dish is crafted with passion, using the finest seasonal
              ingredients to create an unforgettable dining experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 bg-white border-b border-stone-100 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <MenuCategoryTabs
            categories={menuCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onClick={() => setSelectedDish(item)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Dietary Legend */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white p-6 flex flex-wrap justify-center gap-6 text-sm text-stone-500">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-green-100 rounded-full" />
              Vegetarian
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-amber-100 rounded-full" />
              Gluten-Free
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 bg-rose-100 rounded-full" />
              Signature Dish
            </span>
          </div>
        </div>
      </section>

      {/* Dish Detail Modal */}
      <DishDetailModal
        dish={selectedDish}
        isOpen={!!selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  );
}
