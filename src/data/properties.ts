export type Region = "Luzon" | "Visayas" | "Mindanao";

export const propertyTypes = [
  "Lot",
  "Condo",
  "House and Lot",
  "Townhouse",
  "Apartment",
  "Commercial Space",
  "Beach/Resort Property",
  "Farm Lot",
] as const;

export type PropertyType = (typeof propertyTypes)[number];

export type PropertyImage = {
  src: string;
  alt: string;
};

export type Property = {
  id: number;
  name: string;
  region: Region;
  type: PropertyType;
  location: string;
  price: number;
  size: string;
  image: string;
  imageAlt: string;
  images: PropertyImage[];
  description: string;
  features: string[];
  tag?: string;
  featured?: boolean;
};

const placeholder = (photoId: string) =>
  photoId.startsWith("https://")
    ? photoId
    : `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&q=85`;

function propertyPhotos(type: PropertyType, location: string, photoIds: [string, string, string, string]) {
  const subject: Record<PropertyType, string> = {
    Lot: "Open residential land",
    Condo: "Modern condominium interior",
    "House and Lot": "House exterior with a yard",
    Townhouse: "Contemporary townhouse exterior",
    Apartment: "Apartment building and interior",
    "Commercial Space": "Commercial office or storefront",
    "Beach/Resort Property": "Beachfront resort property",
    "Farm Lot": "Green farmland and fields",
  };
  const featuresByType: Record<PropertyType, string[]> = {
    Lot: ["Road access", "Residential zoning", "Utilities nearby"],
    Condo: ["24-hour security", "Building amenities", "City access"],
    "House and Lot": ["Private yard", "Gated community", "Parking space"],
    Townhouse: ["Multi-level layout", "Dedicated parking", "Community setting"],
    Apartment: ["Practical floor plan", "Nearby essentials", "Secure entry"],
    "Commercial Space": ["Business-ready layout", "Customer access", "Flexible fit-out"],
    "Beach/Resort Property": ["Coastal setting", "Outdoor entertaining space", "Hospitality potential"],
    "Farm Lot": ["Agricultural land", "Open countryside views", "Road access"],
  };
  const [mainId, ...extraIds] = photoIds;
  const description = subject[type];
  return {
    image: placeholder(mainId),
    imageAlt: `${description} in ${location}.`,
    images: extraIds.map((id, index) => ({
      src: placeholder(id),
      alt: `${description} in ${location}, additional view ${index + 1}.`,
    })),
    features: featuresByType[type],
  };
}

export const properties: Property[] = [
  {
    id: 1,
    name: "The Glasshouse",
    region: "Luzon",
    type: "House and Lot",
    location: "Muntinlupa City, Metro Manila",
    price: 42800000,
    size: "312 sqm · 4 bedrooms · 4 bathrooms",
    ...propertyPhotos("House and Lot", "Muntinlupa City, Metro Manila", [
      "photo-1564013799919-ab600027ffc6",
      "photo-1600585154340-be6161a56a0c",
      "photo-1600607687939-ce8a6c25118c",
      "photo-1600566753086-00f18fb6b3ea",
    ]),
    description: "A spacious contemporary home in the leafy Ayala Alabang community. Enjoy generous living spaces and a private garden.",
    tag: "FEATURED",
    featured: true,
  },
  {
    id: 2,
    name: "The Residences at Greenbelt",
    region: "Luzon",
    type: "Condo",
    location: "Makati City, Metro Manila",
    price: 18900000,
    size: "128 sqm · 2 bedrooms · 2 bathrooms",
    ...propertyPhotos("Condo", "Makati City, Metro Manila", [
      "photo-1522708323590-d24dbb6b0267",
      "photo-1502672260266-1c1ef2d93688",
      "photo-1493809842364-78817add7ffb",
      "photo-1484154218962-a197022b5858",
    ]),
    description: "A bright city residence just moments from Greenbelt. Ideal for a convenient Makati lifestyle.",
    tag: "NEW LISTING",
  },
  {
    id: 3,
    name: "Casa Amara",
    region: "Luzon",
    type: "House and Lot",
    location: "Santa Rosa City, Laguna",
    price: 26500000,
    size: "246 sqm · 3 bedrooms · 3 bathrooms",
    ...propertyPhotos("House and Lot", "Santa Rosa City, Laguna", [
      "photo-1570129477492-45c003edd2be",
      "photo-1600210492486-724fe5c67fb0",
      "photo-1600566753190-17f0baa2a6c3",
      "photo-1600607687920-4e2a09cf159d",
    ]),
    description: "A welcoming family home in the Nuvali area, with comfortable interiors and room to grow.",
  },
  {
    id: 4,
    name: "Harbor View Penthouse",
    region: "Luzon",
    type: "Condo",
    location: "Pasay City, Metro Manila",
    price: 35600000,
    size: "205 sqm · 3 bedrooms · 3 bathrooms",
    ...propertyPhotos("Condo", "Pasay City, Metro Manila", [
      "photo-1600047509807-ba8f99d2cdde",
      "photo-1600566752355-35792bedcfea",
      "https://images.pexels.com/photos/2090651/pexels-photo-2090651.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "photo-1600585152915-d208bec867a1",
    ]),
    description: "A light-filled penthouse along Roxas Boulevard with expansive views and easy access to the bay.",
    featured: true,
  },
  {
    id: 5,
    name: "Pinecrest Townhouse",
    region: "Luzon",
    type: "Townhouse",
    location: "Baguio City, Benguet",
    price: 9200000,
    size: "110 sqm · 3 bedrooms · 2 bathrooms",
    ...propertyPhotos("Townhouse", "Baguio City, Benguet", [
      "photo-1600047509782-20d39509f26d",
      "photo-1512917774080-9991f1c4c750",
      "photo-1505693416388-ac5ce068fe85",
      "photo-1511818966892-d7d671e672a2",
    ]),
    description: "A cozy multi-level home in a quiet Baguio neighborhood, close to schools and city amenities.",
  },
  {
    id: 6,
    name: "Taal Ridge Homesite",
    region: "Luzon",
    type: "Lot",
    location: "Tagaytay City, Cavite",
    price: 6800000,
    size: "300 sqm lot",
    ...propertyPhotos("Lot", "Tagaytay City, Cavite", [
      "photo-1500382017468-9049fed747ef",
      "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "photo-1511497584788-876760111969",
      "photo-1472396961693-142e6e269027",
    ]),
    description: "A ready-to-build residential lot in Tagaytay, suited for a relaxed weekend home or a permanent residence.",
  },
  {
    id: 7,
    name: "Cebu Seaview Residences",
    region: "Visayas",
    type: "Condo",
    location: "Cebu City, Cebu",
    price: 12800000,
    size: "82 sqm · 2 bedrooms · 2 bathrooms",
    ...propertyPhotos("Condo", "Cebu City, Cebu", [
      "photo-1545324418-cc1a3fa10c00",
      "photo-1460317442991-0ec209397118",
      "photo-1448630360428-65456885c650",
      "photo-1523217582562-09d0def993a6",
    ]),
    description: "A modern Cebu City condominium with generous windows and convenient access to business districts.",
    tag: "FEATURED",
    featured: true,
  },
  {
    id: 8,
    name: "Iloilo Garden Townhome",
    region: "Visayas",
    type: "Townhouse",
    location: "Iloilo City, Iloilo",
    price: 7800000,
    size: "105 sqm · 3 bedrooms · 2 bathrooms",
    ...propertyPhotos("Townhouse", "Iloilo City, Iloilo", [
      "photo-1536376072261-38c75010e6c9",
      "photo-1502005229762-cf1b2da7c5d6",
      "photo-1554995207-c18c203602cb",
      "photo-1616486338812-3dadae4b4ace",
    ]),
    description: "A practical, low-maintenance townhome in a growing Iloilo neighborhood with a small private garden.",
  },
  {
    id: 9,
    name: "Bacolod Heritage House",
    region: "Visayas",
    type: "House and Lot",
    location: "Bacolod City, Negros Occidental",
    price: 11500000,
    size: "220 sqm · 4 bedrooms · 3 bathrooms",
    ...propertyPhotos("House and Lot", "Bacolod City, Negros Occidental", [
      "photo-1513694203232-719a280e022f",
      "photo-1615874694520-474822394e73",
      "photo-1510798831971-661eb04b3739",
      "photo-1605146769289-440113cc3d00",
    ]),
    description: "A roomy family home in Bacolod with classic details and space for outdoor gatherings.",
  },
  {
    id: 10,
    name: "Boracay Shoreline Retreat",
    region: "Visayas",
    type: "Beach/Resort Property",
    location: "Malay, Aklan",
    price: 38500000,
    size: "410 sqm · 6 bedrooms · 6 bathrooms",
    ...propertyPhotos("Beach/Resort Property", "Malay, Aklan", [
      "photo-1500375592092-40eb2168fd21",
      "photo-1507525428034-b723cf961d3e",
      "photo-1499793983690-e29da59ef1c2",
      "photo-1519046904884-53103b34b206",
    ]),
    description: "A small resort-style property in Malay, Aklan, suited for a private island retreat or hospitality venture.",
    tag: "ISLAND LIVING",
    featured: true,
  },
  {
    id: 11,
    name: "Tagbilaran Central Apartment",
    region: "Visayas",
    type: "Apartment",
    location: "Tagbilaran City, Bohol",
    price: 4200000,
    size: "72 sqm · 2 bedrooms · 1 bathroom",
    ...propertyPhotos("Apartment", "Tagbilaran City, Bohol", [
      "photo-1515263487990-61b07816b324",
      "photo-1507089947368-19c1da9775ae",
      "photo-1519710164239-da123dc03ef4",
      "photo-1494438639946-1ebd1d20bf85",
    ]),
    description: "A comfortable, well-located apartment close to Tagbilaran's shops, schools, and transport links.",
  },
  {
    id: 12,
    name: "Cebu Business Park Office",
    region: "Visayas",
    type: "Commercial Space",
    location: "Cebu City, Cebu",
    price: 16800000,
    size: "96 sqm office",
    ...propertyPhotos("Commercial Space", "Cebu City, Cebu", [
      "photo-1497366754035-f200968a6e72",
      "photo-1497366811353-6870744d04b2",
      "photo-1497366216548-37526070297c",
      "photo-1497366858526-0766cadbe8fa",
    ]),
    description: "A flexible commercial office in Cebu Business Park, ready for a growing professional team.",
  },
  {
    id: 13,
    name: "Davao Heights Family Home",
    region: "Mindanao",
    type: "House and Lot",
    location: "Davao City, Davao del Sur",
    price: 13800000,
    size: "190 sqm · 3 bedrooms · 3 bathrooms",
    ...propertyPhotos("House and Lot", "Davao City, Davao del Sur", [
      "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ]),
    description: "A spacious family home in Davao City with a practical layout and room for outdoor living.",
    tag: "NEW LISTING",
    featured: true,
  },
  {
    id: 14,
    name: "Cagayan de Oro City Condo",
    region: "Mindanao",
    type: "Condo",
    location: "Cagayan de Oro City, Misamis Oriental",
    price: 6900000,
    size: "76 sqm · 2 bedrooms · 2 bathrooms",
    ...propertyPhotos("Condo", "Cagayan de Oro City, Misamis Oriental", [
      "photo-1493663284031-b7e3aefcae8e",
      "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "https://images.pexels.com/photos/276554/pexels-photo-276554.jpeg?auto=compress&cs=tinysrgb&w=1200",
    ]),
    description: "A well-planned condominium near Cagayan de Oro's commercial and university districts.",
  },
  {
    id: 15,
    name: "Zamboanga Garden Lot",
    region: "Mindanao",
    type: "Lot",
    location: "Zamboanga City, Zamboanga del Sur",
    price: 3500000,
    size: "280 sqm lot",
    ...propertyPhotos("Lot", "Zamboanga City, Zamboanga del Sur", [
      "photo-1534274988757-a28bf1a57c17",
      "photo-1464822759023-fed622ff2c3b",
      "photo-1473448912268-2022ce9509d8",
      "photo-1500534623283-312aade485b7",
    ]),
    description: "A residential lot in Zamboanga City with space for a custom home and garden.",
  },
  {
    id: 16,
    name: "General Santos Retail Corner",
    region: "Mindanao",
    type: "Commercial Space",
    location: "General Santos City, South Cotabato",
    price: 9500000,
    size: "88 sqm retail space",
    ...propertyPhotos("Commercial Space", "General Santos City, South Cotabato", [
      "photo-1504384308090-c894fdcc538d",
      "https://images.pexels.com/photos/1642125/pexels-photo-1642125.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "photo-1521737711867-e3b97375f902",
      "photo-1517502884422-41eaead166d4",
    ]),
    description: "A street-level retail unit in General Santos, suitable for a neighborhood shop or service business.",
    featured: true,
  },
  {
    id: 17,
    name: "Davao Riverside Apartment",
    region: "Mindanao",
    type: "Apartment",
    location: "Davao City, Davao del Sur",
    price: 3600000,
    size: "68 sqm · 2 bedrooms · 1 bathroom",
    ...propertyPhotos("Apartment", "Davao City, Davao del Sur", [
      "photo-1501785888041-af3ef285b470",
      "photo-1441974231531-c6227db76b6e",
      "photo-1469474968028-56623f02e42e",
      "photo-1433086966358-54859d0ed716",
    ]),
    description: "A practical apartment in an established Davao neighborhood, close to daily essentials and transit.",
  },
  {
    id: 18,
    name: "Bukidnon Highlands Farm Lot",
    region: "Mindanao",
    type: "Farm Lot",
    location: "Malaybalay City, Bukidnon",
    price: 4800000,
    size: "1,000 sqm farm lot",
    ...propertyPhotos("Farm Lot", "Malaybalay City, Bukidnon", [
      "photo-1470252649378-9c29740c9fa8",
      "photo-1470071459604-3b5ec3a7fe05",
      "https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=1200",
      "photo-1470770841072-f978cf4d019e",
    ]),
    description: "A generous parcel in the cool Bukidnon highlands, suitable for a hobby farm or countryside retreat.",
  },
];
