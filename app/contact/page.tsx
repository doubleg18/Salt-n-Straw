import { ContactForm } from "@/components/contact-form";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["Dar es Salaam, Tanzania", "Near City Center"],
    action: {
      label: "Get Directions",
      href: "https://maps.google.com",
    },
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+255 123 456 789"],
    action: {
      label: "Call Now",
      href: "tel:+255123456789",
    },
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@saltnstraw.com"],
    action: {
      label: "Send Email",
      href: "mailto:hello@saltnstraw.com",
    },
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["Quick responses guaranteed"],
    action: {
      label: "Chat Now",
      href: "https://wa.me/255123456789",
    },
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="section-padding pb-8 bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              Get in Touch
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Contact Us
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a question, feedback, or just want to say hello? We&apos;d
              love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="section-padding pt-8 pb-12 bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl border border-border p-6 space-y-4 hover:border-gold/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <item.icon className="text-gold" size={24} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <div className="space-y-1">
                  {item.details.map((detail, i) => (
                    <p key={i} className="text-sm text-muted-foreground">
                      {detail}
                    </p>
                  ))}
                </div>
                <a
                  href={item.action.href}
                  target={
                    item.action.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    item.action.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="inline-flex text-sm font-medium text-gold hover:underline"
                >
                  {item.action.label}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <ContactForm />

            {/* Map & Hours */}
            <div className="space-y-6">
              {/* Map */}
              <div className="rounded-3xl overflow-hidden border border-border h-[300px] lg:h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126834.22222834036!2d39.1684019!3d-6.7923542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x185c4bae169bd6f1%3A0x940f6b26a086a1dd!2sDar%20es%20Salaam%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Salt n Straw location"
                />
              </div>

              {/* Hours */}
              <div className="bg-muted rounded-3xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                    <Clock className="text-gold" size={20} />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Opening Hours
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <p className="font-medium text-foreground">
                      Monday - Thursday
                    </p>
                    <p className="text-muted-foreground">11:00 AM - 10:00 PM</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-medium text-foreground">
                      Friday - Sunday
                    </p>
                    <p className="text-muted-foreground">11:00 AM - 11:00 PM</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground pt-2 border-t border-border">
                  We&apos;re closed on major holidays. Please call ahead to
                  confirm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
