export type Villa = {
  slug: string;
  name: string;
  location: string;
  sleeps: number;
  bedrooms: number;
  description: string;
  image: string;
  alt: string;
};

// Unsplash CDN, capped at 1200px wide per the performance brief.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop&fm=jpg`;

export const villas: Villa[] = [
  {
    slug: "villa-eleon",
    name: "Villa Eleon",
    location: "Lofou, Limassol foothills",
    sleeps: 8,
    bedrooms: 4,
    description:
      "A restored stone farmhouse above the vines, four bedrooms and a plunge pool on the terrace, a ten-minute walk down to Lofou's taverna square.",
    image: img("photo-1759414011051-dcc9f0628cbf"),
    alt: "Stone farmhouses set into a green hillside near Lofou village",
  },
  {
    slug: "villa-thalassa",
    name: "Villa Thalassa",
    location: "Pissouri Bay, Limassol coast",
    sleeps: 10,
    bedrooms: 5,
    description:
      "Five bedrooms and forty metres of private frontage on Pissouri's pebble shore, the sea close enough to hear from every room after dark.",
    image: img("photo-1761926545961-252275b47a2a"),
    alt: "Villa pool terrace overlooking the sea with bamboo trees",
  },
  {
    slug: "villa-ambelia",
    name: "Villa Ambelia",
    location: "Vouni, Paphos wine country",
    sleeps: 6,
    bedrooms: 3,
    description:
      "Three bedrooms around a courtyard pool, ringed by the vineyards Vouni is named for, a fifteen-minute drive to two working wineries.",
    image: img("photo-1633368098496-be7b5571547c"),
    alt: "Courtyard villa with a pool surrounded by vineyard hillside",
  },
  {
    slug: "villa-kyma",
    name: "Villa Kyma",
    location: "Coral Bay, Paphos coast",
    sleeps: 8,
    bedrooms: 4,
    description:
      "Built in 2019, four bedrooms with sea views from every one and an eight-minute walk down to the sand at Coral Bay.",
    image: img("photo-1765279162736-14c7d64ff820"),
    alt: "Modern white villa with a pool and palm tree near the coast",
  },
  {
    slug: "casa-petra",
    name: "Casa Petra",
    location: "Kalopanayiotis, Troodos foothills",
    sleeps: 6,
    bedrooms: 3,
    description:
      "An old stone house on the edge of a mountain village, a wood-burning stove for the cooler months, the monastery a short walk down the hill.",
    image: img("photo-1759132739136-4a2e7a6a3ee3"),
    alt: "Old stone house on a cloudy mountain slope in a Troodos village",
  },
  {
    slug: "villa-selene",
    name: "Villa Selene",
    location: "Governor's Beach, Limassol coast",
    sleeps: 10,
    bedrooms: 5,
    description:
      "Five bedrooms and an infinity pool set on the cliff edge above Governor's Beach, the white chalk cliffs visible from every terrace chair.",
    image: img("photo-1783442619815-943376e2ac6c"),
    alt: "Cliffside infinity pool overlooking the sea at dusk",
  },
];
