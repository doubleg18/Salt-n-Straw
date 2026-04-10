import Image from "next/image";
import Link from "next/link";
import { Heart, Utensils, Users, Star } from "lucide-react";

const values = [
  {
    icon: Utensils,
    title: "Quality First",
    description:
      "Every ingredient is carefully selected, every dish crafted with passion. We never compromise on quality.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description:
      "From our kitchen to your table, everything we serve is prepared with genuine care and attention.",
  },
  {
    icon: Users,
    title: "Family Spirit",
    description:
      "We treat every guest like family. Our warm hospitality makes you feel right at home.",
  },
  {
    icon: Star,
    title: "Consistency",
    description:
      "Whether it's your first visit or your fiftieth, expect the same exceptional experience every time.",
  },
];

const gallery = [
  { src: "/images/chicken-chipolata-pizza.png", alt: "Heart-shaped pizza" },
  { src: "/images/grilled-fish.png", alt: "Grilled fish" },
  { src: "/images/soft-serve-dessert.png", alt: "Soft serve dessert" },
  { src: "/images/bbq-wings.png", alt: "BBQ Wings" },
  { src: "/images/ice-cream-cone.png", alt: "Ice cream cone" },
  { src: "/images/spicy-garlic-fish.png", alt: "Spicy garlic fish" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/storefront.png"
            alt="Salt n Straw storefront"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        <div className="relative z-10 text-center px-4">
          <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
            Our Story
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            About Salt n Straw
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Where Every Bite Tells a Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Salt n Straw was born from a simple dream: to create a place
                  where great food meets genuine hospitality. Located in the
                  heart of Dar es Salaam, we&apos;ve become a beloved gathering
                  spot for families, friends, and food lovers alike.
                </p>
                <p>
                  Our journey began with a passion for cooking and a belief that
                  dining should be an experience, not just a meal. We source the
                  finest ingredients, perfect our recipes, and serve each dish
                  with pride.
                </p>
                <p>
                  From our signature tender steaks to our artisan ice creams,
                  every item on our menu reflects our commitment to excellence.
                  But what truly sets us apart is our warmth - because here,
                  you&apos;re not just a customer, you&apos;re family.
                </p>
              </div>
              <blockquote className="border-l-4 border-gold pl-6 py-2 my-8">
                <p className="text-foreground font-serif italic text-xl">
                  &ldquo;The service is outstanding. It feels like family
                  serving family.&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Image */}
            <div className="relative order-1 lg:order-2">
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="/images/fries-chicken.png"
                  alt="Salt n Straw dining"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/10 rounded-3xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              The Heart of Salt n Straw
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Meena & Altaf
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Our hosts are always present, ensuring every guest receives the
              warmth and attention they deserve. Their dedication to hospitality
              is what makes Salt n Straw special.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-muted rounded-3xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                <span className="text-gold font-serif text-4xl font-bold">
                  M&A
                </span>
              </div>
              <div className="text-center md:text-left">
                <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                  Meena & Altaf
                </h3>
                <p className="text-gold font-medium mb-4">Owners & Hosts</p>
                <p className="text-muted-foreground leading-relaxed">
                  &ldquo;We believe in creating memorable experiences through
                  exceptional food and genuine hospitality. Every dish we serve
                  carries our passion, and every guest we welcome becomes part
                  of our extended family. Thank you for choosing Salt n
                  Straw.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              What We Stand For
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Our Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl border border-border p-6 space-y-4 hover:border-gold/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <value.icon className="text-gold" size={24} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-card">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              A Glimpse Inside
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Our Gallery
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-2xl overflow-hidden group"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Ready to Experience Salt n Straw?
            </h2>
            <p className="text-lg text-muted-foreground">
              Come hungry, leave happy. We can&apos;t wait to serve you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/reservations"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-all hover:bg-primary/90 gold-glow-hover"
              >
                Book a Table
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full border-2 border-foreground/20 px-8 py-4 text-lg font-semibold text-foreground transition-all hover:border-gold hover:text-gold"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
