import { Hero } from "@/components/hero";
import { FeaturedMenu } from "@/components/featured-menu";
import { AboutPreview } from "@/components/about-preview";
import { TestimonialCarousel } from "@/components/testimonial-carousel";
import { LocationSection } from "@/components/location-section";
import { CTASection } from "@/components/cta-section";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Featured Menu */}
      <FeaturedMenu />

      {/* About Preview */}
      <AboutPreview />

      {/* Testimonials */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
              Testimonials
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              What Our Guests Say
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {"Don't just take our word for it. Here's what our beloved guests have to say about their Salt n Straw experience."}
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* Location & Hours */}
      <LocationSection />

      {/* CTA */}
      <CTASection />
    </>
  );
}
