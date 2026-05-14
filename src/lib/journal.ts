export interface JournalEntry {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export const journal: JournalEntry[] = [
  {
    slug: "the-language-of-bees",
    title: "The Language of Bees",
    excerpt:
      "What ancient Himalayan beekeepers know about the dance of pollinators — and what modern science is finally beginning to confirm.",
    date: "March 18, 2026",
    category: "Stories",
    readTime: "6 min",
  },
  {
    slug: "harvest-at-dawn",
    title: "Harvest at Dawn in the Spiti Valley",
    excerpt:
      "Following the honey gatherers up a frostbitten ridge at 3,400 metres, where the rules of haste do not apply.",
    date: "February 22, 2026",
    category: "Field Notes",
    readTime: "8 min",
  },
  {
    slug: "why-raw-matters",
    title: "Why 'Raw' Is More Than a Marketing Word",
    excerpt:
      "The case for honey that has never been heated, filtered, or stripped — a quiet manifesto on patience and pollen.",
    date: "January 30, 2026",
    category: "Philosophy",
    readTime: "5 min",
  },
  {
    slug: "kashmir-roses",
    title: "The Roses of Kashmir, in Their Own Time",
    excerpt:
      "On the damask blossoms that perfume the Vale, and the women who pluck them between four and seven in the morning.",
    date: "December 12, 2025",
    category: "Heritage",
    readTime: "7 min",
  },
  {
    slug: "ayurveda-and-honey",
    title: "Honey in the Ayurvedic Imagination",
    excerpt:
      "The classical texts call honey madhu — and prescribe it not as sweetener, but as carrier, vehicle, and quiet medicine.",
    date: "November 04, 2025",
    category: "Philosophy",
    readTime: "9 min",
  },
];
