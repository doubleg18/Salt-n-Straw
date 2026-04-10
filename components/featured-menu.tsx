import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MenuCard } from "./menu-card";
import { menuItems } from "@/lib/menu-data";

export function FeaturedMenu() {
  // Get featured items (chef's recommendations and popular items)
  const featuredItems = menuItems
    .filter((item) => item.isChefRecommendation || item.isPopular)
    .slice(0, 6);

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-gold text-sm font-medium uppercase tracking-wider mb-4">
            Our Specialties
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {"What's Cooking?"}
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Warning: Reading this menu on an empty stomach is not recommended.
            Our chef&apos;s finest creations await.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-lg font-medium text-gold hover:underline underline-offset-4 transition-colors group"
          >
            See Full Menu
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
