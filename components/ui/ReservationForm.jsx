import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  Users,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ReservationForm() {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const timeSlots = [
    "11:30 AM",
    "12:00 PM",
    "12:30 PM",
    "1:00 PM",
    "1:30 PM",
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
  ];

  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8+"];

  const validate = () => {
    const newErrors = {};

    if (!formData.date) newErrors.date = "Please select a date";
    if (!formData.time) newErrors.time = "Please select a time";
    if (!formData.guests) newErrors.guests = "Please select party size";
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone is required";
    } else if (!/^[\d\s\-\(\)\+]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 md:p-12 text-center max-w-lg mx-auto"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle className="w-10 h-10 text-green-600" />
        </motion.div>
        <h3
          className="text-2xl font-light text-stone-800 mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Reservation Confirmed
        </h3>
        <p className="text-stone-600 mb-2">Thank you, {formData.name}!</p>
        <p className="text-stone-500 text-sm mb-8">
          We've sent a confirmation to {formData.email}.<br />
          We look forward to seeing you on{" "}
          {new Date(formData.date).toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}{" "}
          at {formData.time}.
        </p>
        <Button
          onClick={() => {
            setIsSuccess(false);
            setFormData({
              date: "",
              time: "",
              guests: "",
              name: "",
              email: "",
              phone: "",
              notes: "",
            });
          }}
          className="bg-amber-600 hover:bg-amber-700 text-white rounded-none px-8"
        >
          Make Another Reservation
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 shadow-sm">
      <div className="grid md:grid-cols-3 gap-6 mb-6">
        {/* Date */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <Calendar className="w-4 h-4" />
            Date
          </label>
          <Input
            type="date"
            min={getTomorrowDate()}
            value={formData.date}
            onChange={(e) => handleChange("date", e.target.value)}
            className={`rounded-none h-12 ${
              errors.date ? "border-red-400" : "border-stone-200"
            }`}
          />
          {errors.date && (
            <p className="text-red-500 text-xs mt-1">{errors.date}</p>
          )}
        </div>

        {/* Time */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <Clock className="w-4 h-4" />
            Time
          </label>
          <select
            value={formData.time}
            onChange={(e) => handleChange("time", e.target.value)}
            className={`w-full rounded-none h-12 border px-3 text-sm ${
              errors.time ? "border-red-400" : "border-stone-200"
            }`}
          >
            <option value="">Select time</option>
            {timeSlots.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && (
            <p className="text-red-500 text-xs mt-1">{errors.time}</p>
          )}
        </div>

        {/* Guests */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <Users className="w-4 h-4" />
            Party Size
          </label>
          <select
            value={formData.guests}
            onChange={(e) => handleChange("guests", e.target.value)}
            className={`w-full rounded-none h-12 border px-3 text-sm ${
              errors.guests ? "border-red-400" : "border-stone-200"
            }`}
          >
            <option value="">Select guests</option>
            {guestOptions.map((num) => (
              <option key={num} value={num}>
                {num} {num === "1" ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <p className="text-red-500 text-xs mt-1">{errors.guests}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Name */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <User className="w-4 h-4" />
            Full Name
          </label>
          <Input
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`rounded-none h-12 ${
              errors.name ? "border-red-400" : "border-stone-200"
            }`}
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <Mail className="w-4 h-4" />
            Email
          </label>
          <Input
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`rounded-none h-12 ${
              errors.email ? "border-red-400" : "border-stone-200"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <Phone className="w-4 h-4" />
            Phone
          </label>
          <Input
            type="tel"
            placeholder="(415) 555-0123"
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`rounded-none h-12 ${
              errors.phone ? "border-red-400" : "border-stone-200"
            }`}
          />
          {errors.phone && (
            <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Notes */}
        <div>
          <label className="flex items-center gap-2 text-sm text-stone-600 mb-2">
            <MessageSquare className="w-4 h-4" />
            Special Requests (Optional)
          </label>
          <Input
            type="text"
            placeholder="Allergies, celebrations, etc."
            value={formData.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
            className="rounded-none h-12 border-stone-200"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-amber-600 hover:bg-amber-700 text-white h-14 rounded-none text-base tracking-wide disabled:opacity-50"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" />
            Processing...
          </span>
        ) : (
          "Reserve My Table"
        )}
      </Button>
    </form>
  );
}
