import React, { useState, useEffect } from "react";
import { hours } from "../data/siteConfig";

export default function OpenStatusBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("");

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const dayIndex = now.getDay();
      const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const today = days[dayIndex];
      const todayHours = hours.find((h) => h.day === today);

      if (!todayHours || todayHours.closed) {
        setIsOpen(false);
        setCurrentStatus("Closed today");
        return;
      }

      const currentTime = now.getHours() * 60 + now.getMinutes();
      const [openHour, openMin] = todayHours.open.split(":").map(Number);
      const [closeHour, closeMin] = todayHours.close.split(":").map(Number);
      const openTime = openHour * 60 + openMin;
      const closeTime = closeHour * 60 + closeMin;

      if (currentTime >= openTime && currentTime < closeTime) {
        setIsOpen(true);
        const closeFormatted = formatTime(todayHours.close);
        setCurrentStatus(`Open until ${closeFormatted}`);
      } else if (currentTime < openTime) {
        setIsOpen(false);
        const openFormatted = formatTime(todayHours.open);
        setCurrentStatus(`Opens at ${openFormatted}`);
      } else {
        setIsOpen(false);
        setCurrentStatus("Closed for today");
      }
    };

    const formatTime = (time) => {
      const [hour, min] = time.split(":").map(Number);
      const ampm = hour >= 12 ? "PM" : "AM";
      const hour12 = hour % 12 || 12;
      return `${hour12}:${min.toString().padStart(2, "0")} ${ampm}`;
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
        isOpen ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${
          isOpen ? "bg-green-500" : "bg-red-500"
        } animate-pulse`}
      />
      {currentStatus}
    </div>
  );
}
