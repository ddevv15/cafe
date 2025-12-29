import React from "react";
import { motion } from "framer-motion";
import { Phone, Clock, Users, Sparkles } from "lucide-react";
import ReservationForm from "../components/ui/ReservationForm";
import { siteConfig, hours } from "../components/data/siteConfig";

export default function Reservations() {
  const formatTime = (time) => {
    const [hour, min] = time.split(":").map(Number);
    const ampm = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 || 12;
    return `${hour12}:${min.toString().padStart(2, "0")} ${ampm}`;
  };

  return (
    <div className="pt-24 pb-16 min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920"
            alt="Private dining"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-amber-400 text-sm tracking-[0.3em] uppercase font-medium">
              Book Your Table
            </span>
            <h1
              className="text-5xl md:text-6xl font-light text-white mt-4 mb-6 tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Reservations
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Secure your spot for an exceptional dining experience. We
              recommend booking in advance, especially for weekends.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Reservation Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2
                  className="text-2xl font-light text-stone-800 mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Make a Reservation
                </h2>
                <ReservationForm />
              </motion.div>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-8">
              {/* Contact */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white p-8 shadow-sm"
              >
                <h3 className="text-lg font-medium text-stone-800 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-amber-600" />
                  Prefer to Call?
                </h3>
                <p className="text-stone-500 text-sm mb-4">
                  Our team is happy to help with reservations, special requests,
                  or any questions.
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-xl font-medium text-amber-600 hover:text-amber-700 transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </motion.div>

              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white p-8 shadow-sm"
              >
                <h3 className="text-lg font-medium text-stone-800 mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-amber-600" />
                  Hours of Operation
                </h3>
                <ul className="space-y-2 text-sm">
                  {hours.map((day) => (
                    <li
                      key={day.day}
                      className="flex justify-between text-stone-600"
                    >
                      <span>{day.day}</span>
                      <span className="font-medium">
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

              {/* Private Events */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-amber-600 p-8 text-white"
              >
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Private Events
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  Planning a special celebration? Our private dining room
                  accommodates up to 20 guests.
                </p>
                <a
                  href={`mailto:${siteConfig.email}?subject=Private Event Inquiry`}
                  className="text-sm underline underline-offset-4 hover:text-white/80 transition-colors"
                >
                  Inquire About Private Events →
                </a>
              </motion.div>

              {/* Party Size Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-stone-100 p-6 text-sm text-stone-600"
              >
                <div className="flex items-start gap-3">
                  <Users className="w-5 h-5 text-stone-400 shrink-0 mt-0.5" />
                  <p>
                    For parties larger than 8 guests, please call us directly or
                    inquire about our private dining options.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
