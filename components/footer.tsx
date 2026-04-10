import Link from "next/link";
import { Instagram, Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/">
              <span className="font-serif text-2xl font-bold text-foreground">
                Salt <span className="text-gold">n</span> Straw
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Where every bite tells a story. Premium steaks, handcrafted
              pizzas, and artisan ice cream in Dar es Salaam.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-muted hover:bg-gold hover:text-primary-foreground transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/menu", label: "Our Menu" },
                { href: "/about", label: "About Us" },
                { href: "/reservations", label: "Reservations" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>Dar es Salaam, Tanzania</span>
              </li>
              <li>
                <a
                  href="tel:+255123456789"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <Phone size={18} className="text-gold shrink-0" />
                  <span>+255 123 456 789</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@saltnstraw.com"
                  className="flex items-center gap-3 text-sm text-muted-foreground hover:text-gold transition-colors"
                >
                  <Mail size={18} className="text-gold shrink-0" />
                  <span>hello@saltnstraw.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-semibold text-foreground">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Clock size={18} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Mon - Thu</p>
                  <p>11:00 AM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Clock size={18} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Fri - Sun</p>
                  <p>11:00 AM - 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Salt n Straw. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with love, served with a smile.
          </p>
        </div>
      </div>
    </footer>
  );
}
