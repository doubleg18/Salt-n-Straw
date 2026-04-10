export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isChefRecommendation?: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
}

export const menuItems: MenuItem[] = [
  // Pizza
  {
    id: "1",
    name: "Chicken Chipolata Pizza",
    description:
      "Heart-shaped pizza loaded with seasoned chicken chipolata, melted mozzarella, and fresh bell peppers.",
    price: 25000,
    category: "pizza",
    image: "/images/chicken-chipolata-pizza.png",
    isChefRecommendation: true,
    isPopular: true,
  },

  // Seafood
  {
    id: "2",
    name: "Grilled Fish",
    description:
      "Fresh catch of the day marinated in aromatic herbs and spices, grilled to perfection.",
    price: 32000,
    category: "seafood",
    image: "/images/grilled-fish.png",
    isChefRecommendation: true,
  },
  {
    id: "3",
    name: "Spicy Garlic Fish Grilled",
    description:
      "Tender fish fillets coated in our signature spicy garlic sauce, a house favorite.",
    price: 35000,
    category: "seafood",
    image: "/images/spicy-garlic-fish.png",
    isSpicy: true,
    isPopular: true,
  },
  {
    id: "4",
    name: "Crispy Prawns",
    description:
      "Golden-fried prawns with a crispy coating, served with tangy dipping sauce.",
    price: 38000,
    category: "seafood",
    image: "/images/crispy-dishes.png",
  },

  // Chicken
  {
    id: "5",
    name: "Chicken Crispy",
    description:
      "Juicy chicken pieces with a perfectly crispy exterior, served with our special sauce.",
    price: 22000,
    category: "chicken",
    image: "/images/chicken-crispy.png",
    isPopular: true,
  },
  {
    id: "6",
    name: "BBQ Wings",
    description:
      "Tender chicken wings glazed in our smoky BBQ sauce, caramelized to perfection.",
    price: 18000,
    category: "chicken",
    image: "/images/bbq-wings.png",
    isChefRecommendation: true,
  },
  {
    id: "7",
    name: "Crispy Chicken & Fries",
    description:
      "Classic combo of golden crispy chicken strips with seasoned fries.",
    price: 20000,
    category: "chicken",
    image: "/images/fries-chicken.png",
  },

  // Sides
  {
    id: "8",
    name: "Sauteed Vegetables with Herbs",
    description:
      "Fresh seasonal vegetables sauteed with aromatic herbs and garlic.",
    price: 12000,
    category: "sides",
    image: "/images/sauteed-vegetables.png",
  },

  // Desserts
  {
    id: "9",
    name: "Chocolate Ice Cream Cone",
    description:
      "Rich, creamy chocolate ice cream in a crispy waffle cone. Simple perfection.",
    price: 8000,
    category: "desserts",
    image: "/images/ice-cream-cone.png",
    isPopular: true,
  },
  {
    id: "10",
    name: "Soft Serve Paradise",
    description:
      "Silky soft serve with caramel drizzle, fresh fruits, and a warm molten cake.",
    price: 15000,
    category: "desserts",
    image: "/images/soft-serve-dessert.png",
    isChefRecommendation: true,
  },
  {
    id: "11",
    name: "Chocolate Parfait",
    description:
      "Layers of chocolate mousse, vanilla cream, and cookie crumbles topped with soft serve.",
    price: 14000,
    category: "desserts",
    image: "/images/chocolate-parfait.png",
    isPopular: true,
  },
];

export const categories = [
  { id: "all", name: "All" },
  { id: "pizza", name: "Pizza" },
  { id: "seafood", name: "Seafood" },
  { id: "chicken", name: "Chicken" },
  { id: "sides", name: "Sides" },
  { id: "desserts", name: "Desserts" },
];

export function formatPrice(price: number): string {
  return `TZS ${price.toLocaleString()}`;
}
