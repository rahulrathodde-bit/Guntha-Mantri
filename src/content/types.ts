export type Block =
  | string
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; title?: string; text: string };

export type Section = { id: string; heading: string; blocks: Block[] };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  updated: string; // ISO date
  readMinutes: number;
  image: string;
  imageAlt: string;
  sections: Section[];
  relatedLocations?: string[]; // location keys
  relatedGuides?: string[];
};

export type Post = Article & {
  category: string;
  author: string;
  published: string;
};
