import type { ProductSlug } from "./products";

export type ProjectCaseStudy = {
  productSlug: ProductSlug;
  problem: string;
  solution: string;
  engineeringHighlights: readonly string[];
  sourceUrl?: string;
};

export const projectCaseStudies = [
  {
    productSlug: "foodieplug",
    problem:
      "Meal discovery, pantry planning and food budgeting can be disconnected parts of everyday life.",
    solution:
      "FoodiePlug brings meal discovery, pantry management and shopping plans into a Kenyan-focused food platform.",
    engineeringHighlights: [
      "Django application with PostgreSQL support",
      "Meal, pantry and shopping workflows",
      "SQLite support for local development",
    ],
    sourceUrl: "https://github.com/mauricekabubu/foodieplug",
  },
  {
    productSlug: "pos-system",
    problem:
      "Small businesses need a practical way to handle sales and keep track of their daily transactions.",
    solution:
      "A point-of-sale application that brings sales transactions and day-to-day business management into one workflow.",
    engineeringHighlights: [
      "Flask API with JWT authentication",
      "Offline-first sales and inventory workflows",
      "Dockerized multi-service deployment",
    ],
    sourceUrl: "https://github.com/mauricekabubu/Point-Of-Sale-System",
  },
  {
    productSlug: "sokohub",
    problem:
      "Businesses need an online channel for presenting products and serving customers who shop digitally.",
    solution:
      "SokoHub provides a customer-facing e-commerce experience for discovering products and shopping online.",
    engineeringHighlights: [
      "Modular Django application",
      "Product, cart and checkout workflows",
      "M-Pesa payment processing",
    ],
    sourceUrl: "https://github.com/mauricekabubu/SokoHub",
  },
  {
    productSlug: "hot-news",
    problem:
      "Readers need a clear way to find and read news published online.",
    solution:
      "Hot News presents articles in a reader-facing publishing website.",
    engineeringHighlights: [
      "News API integration",
      "Search and category filtering",
      "Responsive interface with dark mode",
    ],
    sourceUrl: "https://github.com/mauricekabubu/Hot-News-website",
  },
  {
    productSlug: "atom-ai-agent",
    problem:
      "Responding to every incoming WhatsApp message can take time and make routine conversations harder to manage.",
    solution:
      "An AI-powered WhatsApp assistant processes incoming messages and automates conversational responses.",
    engineeringHighlights: [
      "WhatsApp Web messaging with WPPConnect",
      "Configurable multi-provider AI routing",
      "SQLite-backed per-contact memory",
    ],
    sourceUrl: "https://github.com/mauricekabubu/Bot",
  },
] as const satisfies readonly ProjectCaseStudy[];