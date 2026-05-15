export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  badge?: string;
  origin: string;
  weight: string;
  description: string;
  notes: string[];
  ingredients: string;
  category: "Honey" | "Syrups" | "Preserves";
}

export const products: Product[] = [
  {
    slug: "raw-wildflower-honey",
    title: "Raw Wildflower Honey",
    subtitle: "Unfiltered · Unpasteurized",
    price: "₹1,899",
    image: "/images/raw_honey_jar_1778229062162.png",
    badge: "Bestseller",
    origin: "Uttarakhand Highlands",
    weight: "500g",
    category: "Honey",
    description:
      "Harvested from wild bee colonies that forage among Himalayan meadows of rhododendron, clover, and mountain herbs. Cold-extracted, never heated above 35°C, retaining every enzyme, pollen grain, and trace mineral as nature designed.",
    notes: ["Bright floral aroma", "Buttery amber finish", "Subtle herbal warmth"],
    ingredients: "100% raw honey. Nothing else.",
  },
  {
    slug: "premium-dates-syrup",
    title: "Premium Dates Syrup",
    subtitle: "Rich · Natural · Pure",
    price: "₹1,499",
    image: "/images/dates_syrup_jar_1778229076302.png",
    badge: "New Arrival",
    origin: "Kashmir Valley",
    weight: "450g",
    category: "Syrups",
    description:
      "Slow-pressed from sun-ripened Medjool dates grown in mineral-rich Kashmiri soil. A natural sweetener with the depth of caramel and the complexity of molasses — refined sugar's wiser elder sibling.",
    notes: ["Deep caramel body", "Subtle smoke and date palm", "Velvet finish"],
    ingredients: "100% pressed Medjool dates.",
  },
  {
    slug: "acacia-honey",
    title: "Acacia Honey",
    subtitle: "Light · Floral · Rare",
    price: "₹2,199",
    image: "/images/raw_honey_jar_1778229062162.png",
    badge: "Limited",
    origin: "Himachal Pradesh",
    weight: "500g",
    category: "Honey",
    description:
      "Pale as morning mist, drawn from acacia blossoms that bloom for only twenty days a year. Among the rarest honeys in the Himalayan range — exceptionally low in fructose and slow to crystallize.",
    notes: ["Crystal-clear amber", "Delicate vanilla", "Lingering floral sweetness"],
    ingredients: "100% raw acacia honey.",
  },
  {
    slug: "himalayan-pine-honey",
    title: "Himalayan Pine Honey",
    subtitle: "Resinous · Mineral · Bold",
    price: "₹2,499",
    origin: "Spiti Valley",
    image: "/images/raw_honey_jar_1778229062162.png",
    weight: "500g",
    category: "Honey",
    description:
      "A dark, resinous honey gathered from honeydew on alpine pine forests above 3,000m. Robust, mineral-rich, with notes of malt and pine resin — a deeply nourishing winter staple in Himalayan households.",
    notes: ["Smoky pine resin", "Malted depth", "Long mineral finish"],
    ingredients: "100% raw pine forest honey.",
  },
  {
    slug: "jamun-honey",
    title: "Jamun Blossom Honey",
    subtitle: "Earthy · Tonic · Rare",
    price: "₹2,099",
    origin: "Sub-Himalayan Forests",
    image: "/images/dates_syrup_jar_1778229076302.png",
    weight: "500g",
    category: "Honey",
    description:
      "Drawn from jamun (black plum) flowers in late spring. Traditionally treasured in Ayurveda for supporting healthy blood sugar — bold, earthy, with a haunting hint of fruit and forest floor.",
    notes: ["Deep amber-mahogany", "Plum and dark earth", "Tonic herbal undertone"],
    ingredients: "100% raw jamun honey.",
  },
  {
    slug: "rose-petal-preserve",
    title: "Himalayan Rose Preserve",
    subtitle: "Aromatic · Cooling · Heritage",
    price: "₹1,699",
    origin: "Kashmir Valley",
    image: "/images/dates_syrup_jar_1778229076302.png",
    weight: "350g",
    category: "Preserves",
    description:
      "Hand-plucked at dawn from the legendary damask roses of Kashmir, slow-cooked with cane sugar and a whisper of cardamom. A heritage preserve eaten by spoonful, stirred into milk, or layered into desserts.",
    notes: ["Rich rose attar", "Cool cardamom", "Honeyed petals"],
    ingredients: "Damask rose petals, cane sugar, green cardamom.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
