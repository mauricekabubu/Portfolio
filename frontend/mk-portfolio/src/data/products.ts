export type ProductScreenshot = {
  src: string;
  alt: string;
  label: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  technologies: readonly string[];
  features: readonly string[];
  screenshots: readonly ProductScreenshot[];
  demoUrl?: string;
};

export const products = [
  {
    slug: "pos-system",
    name: "POS System",
    category: "BUSINESS MANAGEMENT",
    description:
      "A retail point-of-sale system for streamlining sales, inventory and everyday store operations.",
    overview:
      "A full-stack, offline-first POS built for retail businesses, with sales, inventory, cashier and reporting workflows.",
    technologies: ["Python", "Flask", "MySQL", "Docker"],
    features: [
      "Product search, barcode scanning and checkout",
      "Inventory tracking and low-stock alerts",
      "Receipts, reports and cashier management",
    ],
    screenshots: [
      {
        src: "/images/products/pos-system.jpg",
        alt: "POS System point-of-sale product screenshot",
        label: "Main application",
      },
      {
        src: "/images/products/pos1.jpg",
        alt: "POS System inventory management screenshot",
        label: "Inventory",
      },
      {
        src: "/images/products/pos2.jpg",
        alt: "POS System Barcode scanner",
        label: "Barcode scanner",
      },
      {
        src: "/images/products/inventory.jpg",
        alt: "POS System inventory management screenshot",
        label: "Inventory",
      }
    ],
    demoUrl: "https://codexlabspos.netlify.app/",
  },
  {
    slug: "foodieplug",
    name: "FoodiePlug",
    category: "FOOD & LIFESTYLE",
    description:
      "A Kenyan meal-planning and food-management platform to help make everyday food decisions easier.",
    overview:
      "Discover meals, organise pantry items, plan shopping and make more informed food-budget decisions in one place.",
    technologies: ["Django", "Python", "PostgreSQL"],
    features: [
      "Discover meals and plan menus",
      "Manage pantry items",
      "Plan shopping and food budgets",
    ],
    screenshots: [
      {
        src: "/images/products/foodieplug.jpg",
        alt: "FoodiePlug meal-planning platform screenshot",
        label: "Main application",
      },
      {
        src: "/images/products/food.png",
        alt: "FoodiePlug meal planner screenshot",
        label: "Meal planner",
      },
      {
        src: "/images/products/library.png",
        alt: "FoodiePlug food library screenshot",
        label: "Food library",
      },
    ],
    demoUrl: "https://foodieplug.vercel.app/",
  },
  {
    slug: "sokohub",
    name: "SokoHub",
    category: "E-COMMERCE",
    description:
      "An e-commerce platform that gives customers a convenient way to shop online and businesses a digital storefront.",
    overview:
      "A Django e-commerce application with product discovery, a cart, checkout and M-Pesa payment processing.",
    technologies: ["Django", "Python", "M-Pesa"],
    features: [
      "Product catalogues and customer accounts",
      "Cart, checkout and order processing",
      "M-Pesa payment integration",
    ],
    screenshots: [
      {
        src: "/images/products/sokohub.jpg",
        alt: "SokoHub e-commerce platform screenshot",
        label: "Main application",
      },
      {
        src: "/images/products/ecom.jpg",
        alt: "SokoHub product catalogue screenshot",
        label: "Product catalogue",
      },
    ],
    demoUrl: "https://sokohub-ct0d.onrender.com",
  },
  {
    slug: "hot-news",
    name: "Hot News",
    category: "DIGITAL PUBLISHING",
    description:
      "A news publishing website that makes articles and current information easy to discover and read.",
    overview:
      "A responsive Flask news website that brings together current stories, search and category browsing.",
    technologies: ["Python", "Flask", "News API", "Bootstrap"],
    features: [
      "Current stories from the News API",
      "Keyword search and category filters",
      "Responsive interface with dark mode",
    ],
    screenshots: [
      {
        src: "/images/products/hot-news.png",
        alt: "Hot News publishing website screenshot",
        label: "Main website",
      },
      {
        src: "/images/products/mob.png",
        alt: "Hot News mobile view screenshot",
        label: "Mobile view",
      }
    ],
    
    demoUrl: "https://mauricekabubs.pythonanywhere.com/",
  },
  {
    slug: "atom-ai-agent",
    name: "Atom AI Agent",
    category: "AI & AUTOMATION",
    description:
      "A WhatsApp AI assistant designed to respond to messages and make conversations more helpful.",
    overview:
      "A WhatsApp assistant that routes private conversations to configurable AI providers and keeps isolated conversation memory.",
    technologies: ["Node.js", "WPPConnect", "SQLite", "AI providers"],
    features: [
      "AI responses for individual WhatsApp chats",
      "Configurable AI providers and failover",
      "Per-contact conversation memory",
    ],
    screenshots: [
      {
        src: "/images/products/atom-ai-agent.jpg",
        alt: "Atom AI Agent WhatsApp assistant screenshot",
        label: "Main application",
      },
      {
        src: "/images/products/whatsapp.jpg",
        alt: "Atom AI Agent WhatsApp conversation screenshot",
        label: "Conversation",
      },
    ],
    demoUrl: "https://atom-ai-agent.onrender.com",
  },
] as const satisfies readonly Product[];

export type ProductSlug = (typeof products)[number]["slug"];

export function getProductBySlug(slug: ProductSlug): Product {
  const product = products.find((candidate) => candidate.slug === slug);

  if (!product) {
    throw new Error(`Unknown product slug: ${slug}`);
  }

  return product;
}

export function getProductFromQuery(value: string | null): Product | undefined {
  if (!value) {
    return undefined;
  }

  const normalizedValue = value.trim().toLocaleLowerCase();

  return products.find(
    (product) =>
      product.slug === normalizedValue ||
      product.name.toLocaleLowerCase() === normalizedValue,
  );
}
