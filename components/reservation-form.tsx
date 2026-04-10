"use client";

import { useState } from "react";
import { Calendar, Clock, Users, User, Phone, Mail, MessageSquare, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  specialRequests: string;
}

const timeSlots = [
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM",
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"
];

const partySizes = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

export function ReservationForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    partySize: "",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    // Validate required fields
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time || !formData.partySize) {
      setError("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    // Simulate API call (will be replaced with Firebase later)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Store in localStorage for now (will be replaced with Firebase)
      const reservations = JSON.parse(localStorage.getItem("reservations") || "[]");
      reservations.push({
        ...formData,
        id: Date.now().toString(),
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("reservations", JSON.stringify(reservations));
      
      setIsSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split("T")[0];

  if (isSuccess) {
    return (
      <div className="bg-card rounded-3xl border border-border p-8 md:p-12 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
          <Check className="text-green-500" size={40} />
        </div>
        <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
          Reservation Confirmed!
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Thank you, {formData.name}! We&apos;ve received your reservation for{" "}
          <span className="text-foreground font-medium">{formData.partySize} guest(s)</span> on{" "}
          <span className="text-foreground font-medium">{new Date(formData.date).toLocaleDateString()}</span> at{" "}
          <span className="text-foreground font-medium">{formData.time}</span>.
        </p>
        <p className="text-sm text-muted-foreground">
          A confirmation message will be sent to your phone via WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => {
              setIsSuccess(false);
              setFormData({
                name: "",
                email: "",
                phone: "",
                date: "",
                time: "",
                partySize: "",
                specialRequests: "",
              });
            }}
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 font-medium text-foreground hover:bg-muted transition-colors"
          >
            Make Another Reservation
          </button>
          <a
            href={`https://wa.me/255123456789?text=${encodeURIComponent(
              `Hi! I just made a reservation for ${formData.partySize} guest(s) on ${new Date(formData.date).toLocaleDateString()} at ${formData.time}. Name: ${formData.name}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 font-medium text-white hover:bg-[#25D366]/90 transition-colors"
          >
            Confirm via WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-3xl border border-border p-6 md:p-8 space-y-6">
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Date, Time, Party Size Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Date */}
        <div className="space-y-2">
          <label htmlFor="date" className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Calendar size={16} className="text-gold" />
            Date *
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={today}
            required
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
          />
        </div>

        {/* Time */}
        <div className="space-y-2">
          <label htmlFor="time" className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Clock size={16} className="text-gold" />
            Time *
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all appearance-none cursor-pointer"
          >
            <option value="">Select time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {/* Party Size */}
        <div className="space-y-2">
          <label htmlFor="partySize" className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Users size={16} className="text-gold" />
            Guests *
          </label>
          <select
            id="partySize"
            name="partySize"
            value={formData.partySize}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all appearance-none cursor-pointer"
          >
            <option value="">Select size</option>
            {partySizes.map((size) => (
              <option key={size} value={size}>
                {size} {size === "1" ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Name */}
      <div className="space-y-2">
        <label htmlFor="name" className="flex items-center gap-2 text-sm font-medium text-foreground">
          <User size={16} className="text-gold" />
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="John Doe"
          required
          className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
        />
      </div>

      {/* Email & Phone Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="email" className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Mail size={16} className="text-gold" />
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            required
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Phone size={16} className="text-gold" />
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+255 xxx xxx xxx"
            required
            className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all"
          />
        </div>
      </div>

      {/* Special Requests */}
      <div className="space-y-2">
        <label htmlFor="specialRequests" className="flex items-center gap-2 text-sm font-medium text-foreground">
          <MessageSquare size={16} className="text-gold" />
          Special Requests (optional)
        </label>
        <textarea
          id="specialRequests"
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          placeholder="Any dietary requirements, special occasions, seating preferences..."
          rows={4}
          className="w-full px-4 py-3 rounded-xl bg-muted border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all resize-none"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "w-full py-4 rounded-xl font-semibold text-lg transition-all",
          isSubmitting
            ? "bg-muted text-muted-foreground cursor-not-allowed"
            : "bg-primary text-primary-foreground hover:bg-primary/90 gold-glow-hover"
        )}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 size={20} className="animate-spin" />
            Booking...
          </span>
        ) : (
          "Confirm Reservation"
        )}
      </button>

      <p className="text-xs text-muted-foreground text-center">
        By booking, you agree to our reservation policy. For parties larger than 10, please contact us directly.
      </p>
    </form>
  );
}
