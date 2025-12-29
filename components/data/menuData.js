// Menu items organized by category
export const menuCategories = ["Starters", "Mains", "Desserts", "Drinks"];

export const menuItems = [
  // Starters
  {
    id: 1,
    name: "French Onion Soup",
    category: "Starters",
    price: 14,
    description:
      "Caramelized onions in rich beef broth, topped with gruyère crouton",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400",
  },
  {
    id: 2,
    name: "Burrata Caprese",
    category: "Starters",
    price: 18,
    description: "Creamy burrata, heirloom tomatoes, basil oil, aged balsamic",
    tags: ["vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400",
  },
  {
    id: 3,
    name: "Tuna Tartare",
    category: "Starters",
    price: 22,
    description: "Sushi-grade ahi, avocado mousse, sesame crisps, citrus ponzu",
    tags: ["gluten-free"],
    image: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=400",
  },
  {
    id: 4,
    name: "Escargot Bourguignon",
    category: "Starters",
    price: 19,
    description:
      "Burgundy snails in garlic-herb butter, served with crusty bread",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1604908177453-7462950a6a3b?w=400",
  },
  // Mains
  {
    id: 5,
    name: "Filet Mignon",
    category: "Mains",
    price: 48,
    description:
      "8oz center-cut filet, truffle butter, roasted fingerlings, haricots verts",
    tags: ["signature", "gluten-free"],
    image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400",
  },
  {
    id: 6,
    name: "Pan-Seared Salmon",
    category: "Mains",
    price: 36,
    description:
      "Wild Alaskan salmon, lemon beurre blanc, asparagus, quinoa pilaf",
    tags: ["gluten-free"],
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
  },
  {
    id: 7,
    name: "Duck Confit",
    category: "Mains",
    price: 42,
    description:
      "Slow-cooked duck leg, cherry gastrique, parsnip purée, braised greens",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400",
  },
  {
    id: 8,
    name: "Wild Mushroom Risotto",
    category: "Mains",
    price: 28,
    description:
      "Arborio rice, porcini, chanterelles, truffle oil, aged parmesan",
    tags: ["vegetarian", "gluten-free"],
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
  },
  {
    id: 9,
    name: "Bouillabaisse",
    category: "Mains",
    price: 44,
    description:
      "Provençal seafood stew, mussels, clams, prawns, saffron rouille",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400",
  },
  // Desserts
  {
    id: 10,
    name: "Crème Brûlée",
    category: "Desserts",
    price: 12,
    description: "Classic vanilla bean custard, caramelized sugar crust",
    tags: ["signature", "gluten-free"],
    image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400",
  },
  {
    id: 11,
    name: "Chocolate Soufflé",
    category: "Desserts",
    price: 14,
    description: "Warm Valrhona chocolate, vanilla crème anglaise (20 min)",
    tags: ["vegetarian"],
    image: "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=400",
  },
  {
    id: 12,
    name: "Tarte Tatin",
    category: "Desserts",
    price: 13,
    description: "Caramelized apple tart, calvados ice cream",
    tags: ["vegetarian"],
    image: "https://images.unsplash.com/photo-1562007908-17c67e878c88?w=400",
  },
  // Drinks
  {
    id: 13,
    name: "French 75",
    category: "Drinks",
    price: 16,
    description: "Gin, champagne, lemon, lavender sugar",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400",
  },
  {
    id: 14,
    name: "Espresso Martini",
    category: "Drinks",
    price: 15,
    description: "Vodka, fresh espresso, coffee liqueur, vanilla",
    tags: [],
    image: "https://images.unsplash.com/photo-1545438102-799c3991ffb2?w=400",
  },
  {
    id: 15,
    name: "Sommelier's Selection",
    category: "Drinks",
    price: 18,
    description: "Ask about our rotating wine flight featuring local vineyards",
    tags: ["signature"],
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400",
  },
];

export const featuredDishes = menuItems
  .filter((item) => item.tags.includes("signature"))
  .slice(0, 4);
