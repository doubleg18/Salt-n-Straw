import { ReservationForm } from "@/components/reservation-form";
import { Clock, Phone, Users } from "lucide-react";

export default function ReservationsPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="section-padding pb-8 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              Reservations
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Book Your Table
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Grab a seat before someone else does. Our tables fill up fast, but
              the memories last forever.
            </p>
          </div>
        </div>
      </section>

      {/* Reservation Content */}
      <section className="section-padding pt-8 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <ReservationForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Hours Card */}
              <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <Clock className="text-gold" size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Opening Hours
                  </h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Monday - Thursday</span>
                    <span className="text-foreground">11 AM - 10 PM</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Friday - Sunday</span>
                    <span className="text-foreground">11 AM - 11 PM</span>
                  </div>
                </div>
              </div>

              {/* Large Party Card */}
              <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <Users className="text-gold" size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Large Parties
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  For groups larger than 10, we recommend calling us directly to
                  ensure we can accommodate your party perfectly.
                </p>
              </div>

              {/* Contact Card */}
              <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-foreground">
                    Need Help?
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Questions about your reservation? We&apos;re here to help!
                </p>
                <div className="space-y-2">
                  <a
                    href="tel:+255123456789"
                    className="block text-gold hover:underline text-sm"
                  >
                    +255 123 456 789
                  </a>
                  <a
                    href="https://wa.me/255123456789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#25D366] hover:underline"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              {/* Policy Note */}
              <div className="bg-muted/50 rounded-2xl p-6">
                <h4 className="font-medium text-foreground mb-2">
                  Reservation Policy
                </h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>
                    - Reservations are held for 15 minutes past the booked time
                  </li>
                  <li>
                    - Please notify us of any dietary restrictions in advance
                  </li>
                  <li>
                    - Cancellations should be made at least 2 hours before
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
