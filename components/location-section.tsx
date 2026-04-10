import { MapPin, Clock, Phone } from "lucide-react";

export function LocationSection() {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
            Visit Us
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Find Your Way Here
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We&apos;re located in the heart of Dar es Salaam, ready to serve you
            unforgettable flavors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Cards */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-muted rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <MapPin className="text-gold" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Address
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Dar es Salaam, Tanzania
                <br />
                Near City Center
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gold hover:underline text-sm font-medium"
              >
                Get Directions
              </a>
            </div>

            {/* Hours */}
            <div className="bg-muted rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Clock className="text-gold" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Opening Hours
              </h3>
              <div className="space-y-2 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Mon - Thu</span>
                  <span>11 AM - 10 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri - Sun</span>
                  <span>11 AM - 11 PM</span>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-muted rounded-2xl p-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                <Phone className="text-gold" size={24} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">
                Contact
              </h3>
              <a
                href="tel:+255123456789"
                className="block text-muted-foreground hover:text-gold transition-colors"
              >
                +255 123 456 789
              </a>
              <a
                href="mailto:hello@saltnstraw.com"
                className="block text-muted-foreground hover:text-gold transition-colors"
              >
                hello@saltnstraw.com
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-border h-[400px] lg:h-auto">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126834.22222834036!2d39.1684019!3d-6.7923542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4bae169bd6f1%3A0x940f6b26a086a1dd!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Salt n Straw location map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
