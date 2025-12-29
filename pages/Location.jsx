import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Car, Train } from "lucide-react";
import OpenStatusBadge from "../components/ui/OpenStatusBadge";
import { siteConfig, hours } from "../components/data/siteConfig";

export default function Location() {
  const formatTime = (time) => {
    const [hour, min] = time.split(":").map(Number);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${min.toString().padStart(2, "0")} ${ampm}`;
  };

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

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
              Visit Us
            </span>
            <h1
              className="text-5xl md:text-6xl font-light text-stone-800 mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Location & Hours
            </h1>
            <div className="flex justify-center mt-6">
              <OpenStatusBadge />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative aspect-square lg:aspect-[4/3] bg-stone-200 overflow-hidden">
                {/* Styled map placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-300">
                  <div className="absolute inset-0 opacity-30">
                    {/* Grid pattern to simulate map */}
                    <div className="grid grid-cols-8 grid-rows-8 h-full">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div key={i} className="border border-stone-400/20" />
                      ))}
                    </div>
                  </div>

                  {/* Location marker */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.5 }}
                      className="relative"
                    >
                      <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center shadow-lg">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-600 rotate-45" />
                      <motion.div
                        className="absolute inset-0 bg-amber-600 rounded-full opacity-30"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Overlay with address */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-6">
                  <p className="font-medium text-stone-800">
                    {siteConfig.name}
                  </p>
                  <p className="text-stone-500 text-sm mt-1">
                    {siteConfig.address.street}, {siteConfig.address.city},{" "}
                    {siteConfig.address.state} {siteConfig.address.zip}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      `${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.state}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-amber-600 text-sm font-medium hover:text-amber-700 transition-colors"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Info Cards */}
            <div className="space-y-6">
              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white p-8 shadow-sm"
              >
                <h2
                  className="text-2xl font-light text-stone-800 mb-6 flex items-center gap-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <Clock className="w-6 h-6 text-amber-600" />
                  Hours of Operation
                </h2>
                <ul className="space-y-3">
                  {hours.map((day) => (
                    <li
                      key={day.day}
                      className={`flex justify-between py-2 border-b border-stone-100 last:border-0 ${
                        day.day === today
                          ? "text-amber-600 font-medium"
                          : "text-stone-600"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {day.day}
                        {day.day === today && (
                          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                            Today
                          </span>
                        )}
                      </span>
                      <span>
                        {day.closed
                          ? "Closed"
                          : `${formatTime(day.open)} - ${formatTime(
                              day.close
                            )}`}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white p-8 shadow-sm"
              >
                <h2
                  className="text-2xl font-light text-stone-800 mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Contact Us
                </h2>
                <div className="space-y-4">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-4 text-stone-600 hover:text-amber-600 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-stone-100 group-hover:bg-amber-100 rounded-full flex items-center justify-center transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400">Phone</p>
                      <p className="font-medium">{siteConfig.phone}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-4 text-stone-600 hover:text-amber-600 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-stone-100 group-hover:bg-amber-100 rounded-full flex items-center justify-center transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400">Email</p>
                      <p className="font-medium">{siteConfig.email}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-stone-600">
                    <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400">Address</p>
                      <p className="font-medium">
                        {siteConfig.address.street}
                        <br />
                        {siteConfig.address.city}, {siteConfig.address.state}{" "}
                        {siteConfig.address.zip}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Getting Here */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-amber-50 p-8"
              >
                <h2 className="text-xl font-medium text-stone-800 mb-4">
                  Getting Here
                </h2>
                <div className="space-y-4 text-sm text-stone-600">
                  <div className="flex items-start gap-3">
                    <Car className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-stone-800">By Car</p>
                      <p>
                        Valet parking available. Street parking and nearby
                        garages within walking distance.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Train className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-stone-800">
                        Public Transit
                      </p>
                      <p>
                        5-minute walk from Powell Street BART station. Multiple
                        Muni lines nearby.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


