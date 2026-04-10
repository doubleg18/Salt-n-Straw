import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="section-padding bg-card">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/images/fries-chicken.png"
                alt="Salt n Straw dining experience"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gold/10 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-gold/30 rounded-3xl -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              More Than Just a Restaurant
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              At Salt n Straw, we believe dining is an experience, not just a
              meal. Founded with a passion for great food and warm hospitality,
              we&apos;ve created a space where every guest feels like family.
            </p>
            <blockquote className="border-l-4 border-gold pl-6 py-2 my-8">
              <p className="text-foreground font-serif italic text-xl">
                &ldquo;It feels like family serving family.&rdquo;
              </p>
              <cite className="text-muted-foreground text-sm not-italic mt-2 block">
                - From our Google Reviews
              </cite>
            </blockquote>
            <p className="text-muted-foreground leading-relaxed">
              Meena and Altaf, our hosts, are always present ensuring every
              guest receives the warmth and attention they deserve. From our
              perfectly grilled steaks to our legendary molten lava cake,
              every dish tells a story of passion and dedication.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-lg font-medium text-gold hover:underline underline-offset-4 transition-colors group pt-2"
            >
              Learn Our Story
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
