// src/data/products.ts
export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  description: string;
  purity?: string;
  weight?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Royal Polki Choker",
    price: "$12,500",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    category: "Bridal",
    description: "An exquisite polki choker adorned with diamonds, perfect for royal weddings and heritage celebrations.",
    purity: "22K Gold",
    weight: "15.4g",
  },
  {
    id: "2",
    name: "Diamond Solitaire Ring",
    price: "$8,200",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    category: "Rings",
    description: "Classic solitaire diamond ring set in an 18K white gold crown setting for ultimate brilliance.",
    purity: "18K White Gold",
    weight: "4.8g",
  },
  {
    id: "3",
    name: "Emerald Gold Bangle",
    price: "$4,500",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    category: "Bracelets",
    description: "Elegant gold bangle with brilliant natural emerald accents hand-laid by master craftsmen.",
    purity: "22K Gold",
    weight: "12.0g",
  },
  {
    id: "4",
    name: "Pearl Drop Earrings",
    price: "$3,100",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=800",
    category: "Earrings",
    description: "Luxurious South Sea pearl drop earrings suspended from a delicate diamond clasp.",
    purity: "14K Gold",
    weight: "7.8g",
  },
  {
    id: "5",
    name: "Imperial Ruby Necklace",
    price: "$16,200",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    category: "Gold",
    description: "A signature statement piece featuring premium unheated Burmese rubies and diamonds.",
    purity: "24K Gold",
    weight: "22.5g",
  },
  {
    id: "6",
    name: "Eternity Diamond Band",
    price: "$5,400",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    category: "Rings",
    description: "Indulge in absolute luxury with an unbroken circle of flawless baguette-cut diamonds.",
    purity: "Platinum",
    weight: "6.2g",
  },
  {
    id: "7",
    name: "Cascade Diamond Earrings",
    price: "$9,800",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    category: "Earrings",
    description: "Cascading drop earrings designed to capture the light dynamically with every turn.",
    purity: "18K White Gold",
    weight: "11.2g",
  },
  {
    id: "8",
    name: "Heritage Antique Kadas",
    price: "$7,600",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=800",
    category: "Bracelets",
    description: "Exquisite antique-finish kadas set with rubies and traditional nakshi gold workmanship.",
    purity: "22K Gold",
    weight: "24.5g",
  },
  {
    id: "9",
    name: "Rose Gold Pendant",
    price: "$2,900",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800",
    category: "Gold",
    description: "A delicate every-day luxury rose gold pendant with a central star-cut diamond.",
    purity: "18K Rose Gold",
    weight: "3.5g",
  },
  {
    id: "10",
    name: "Majestic Heritage Choker",
    price: "$21,000",
    image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
    category: "Bridal",
    description: "A crown jewel featuring massive teardrop emeralds and custom hand-selected polki diamonds.",
    purity: "22K Gold",
    weight: "35.0g",
  },
  {
    id: "11",
    name: "Infinity Diamond Bracelet",
    price: "$11,500",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800",
    category: "Bracelets",
    description: "Flawless princess-cut diamonds set in a continuous, elegant infinity pattern.",
    purity: "Platinum",
    weight: "14.2g",
  },
  {
    id: "12",
    name: "Luminous Pearl Ring",
    price: "$3,800",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=800",
    category: "Rings",
    description: "Perfectly round South Sea white pearl mounted on a diamond-encrusted yellow gold band.",
    purity: "18K Gold",
    weight: "5.5g",
  }
];
