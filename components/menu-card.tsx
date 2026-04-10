import Image from "next/image";
import { Flame, Star, Heart } from "lucide-react";
import { MenuItem, formatPrice } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

interface MenuCardProps {
  item: MenuItem;
  className?: string;
}

export function MenuCard({ item, className }: MenuCardProps) {
  return (
    <div
      className={cn(
        "group relative bg-card rounded-2xl overflow-hidden border border-border transition-all duration-300 hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isChefRecommendation && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-gold text-primary-foreground text-xs font-medium">
              <Star size={12} fill="currentColor" />
              {"Chef's Pick"}
            </span>
          )}
          {item.isSpicy && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-destructive text-destructive-foreground text-xs font-medium">
              <Flame size={12} />
              Spicy
            </span>
          )}
          {item.isPopular && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-copper text-foreground text-xs font-medium">
              <Heart size={12} fill="currentColor" />
              Popular
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">
            {item.name}
          </h3>
          <span className="text-gold font-semibold whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </div>
  );
}
