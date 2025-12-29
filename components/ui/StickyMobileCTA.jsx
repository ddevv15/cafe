import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Phone, CalendarCheck } from "lucide-react";
import { siteConfig } from "../data/siteConfig";

export default function StickyMobileCTA() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-3 md:hidden z-40 shadow-lg"
    >
      <div className="flex gap-3">
        <a
          href={`tel:${siteConfig.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-stone-800 text-white text-sm font-medium"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <Link
          to={createPageUrl("Reservations")}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-amber-600 text-white text-sm font-medium"
        >
          <CalendarCheck className="w-4 h-4" />
          Reserve
        </Link>
      </div>
    </motion.div>
  );
}
