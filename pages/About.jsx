import React from "react";
import { motion } from "framer-motion";
import { Award, Heart, Leaf, Users } from "lucide-react";
import { siteConfig } from "../components/data/siteConfig";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description:
        "Every dish is crafted with love and dedication to the art of fine cuisine.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description:
        "We source locally and seasonally, supporting our community and planet.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We pursue perfection in every detail, from ingredients to presentation.",
    },
    {
      icon: Users,
      title: "Community",
      description:
        "Our restaurant is a gathering place where memories are made.",
    },
  ];

  const timeline = [
    { year: "2018", event: "Devbrows Cafe opens its doors in San Francisco" },
    { year: "2019", event: "Awarded 'Best New Restaurant' by SF Chronicle" },
    { year: "2020", event: "Launched farm-to-table partnership program" },
    { year: "2021", event: "Expanded with private dining room" },
    { year: "2022", event: "Chef Marie featured in Food & Wine Magazine" },
    { year: "2023", event: "Celebrated 5 years of culinary excellence" },
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920"
            alt="Restaurant atmosphere"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">
              Our Story
            </span>
            <h1
              className="text-5xl md:text-7xl font-light text-white mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              About Us
            </h1>
            <p className="text-white/80 text-xl max-w-2xl mx-auto font-light">
              {siteConfig.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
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
                The Beginning
              </span>
              <h2
                className="text-4xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                A Dream Realized
              </h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Devbrows Cafe was born from a simple dream: to create a
                  space where exceptional food, warm hospitality, and beautiful
                  moments come together.
                </p>
                <p>
                  Founded in 2018 by Chef Marie Laurent, our restaurant draws
                  inspiration from the elegance of French cuisine while
                  embracing the vibrant, fresh flavors of California. Every dish
                  tells a story—of carefully sourced ingredients, time-honored
                  techniques, and an unwavering commitment to excellence.
                </p>
                <p>
                  We believe dining is more than sustenance; it's an experience
                  to be savored, shared, and remembered. That philosophy guides
                  everything we do.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600"
                alt="Interior detail"
                className="w-full aspect-[3/4] object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600"
                alt="Bar area"
                className="w-full aspect-[3/4] object-cover mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800"
                alt="Chef Marie Laurent"
                className="w-full aspect-square object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
                Meet Our Chef
              </span>
              <h2
                className="text-4xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {siteConfig.founder.name}
              </h2>
              <p className="text-amber-600 font-medium mb-4">
                {siteConfig.founder.title}
              </p>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>{siteConfig.founder.bio}</p>
                <p>
                  After training at Le Cordon Bleu in Paris and honing her craft
                  in Michelin-starred kitchens across Europe, Marie returned to
                  her hometown of San Francisco with a vision: to create a
                  restaurant that honors tradition while celebrating innovation.
                </p>
                <p>
                  "Food is memory, emotion, connection," she says. "Every plate
                  that leaves my kitchen carries a piece of that belief."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">
              What We Stand For
            </span>
            <h2
              className="text-4xl md:text-5xl font-light text-stone-800 mt-4 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-stone-50 hover:bg-amber-50 transition-colors duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-amber-100 rounded-full flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-medium text-stone-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">
              Milestones
            </span>
            <h2
              className="text-4xl md:text-5xl font-light text-white mt-4 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Journey
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-stone-700" />

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center mb-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                  } pl-12 md:pl-0`}
                >
                  <span className="text-amber-400 text-2xl font-light">
                    {item.year}
                  </span>
                  <p className="text-stone-300 mt-2">{item.event}</p>
                </div>
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-amber-500 rounded-full transform md:-translate-x-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
