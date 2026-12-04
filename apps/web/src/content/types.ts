export type Section =
  | { kind: "cards"; heading: string; intro?: string; items: [title: string, text: string][] }
  | { kind: "steps"; heading: string; intro?: string; items: [title: string, text: string][] }
  | { kind: "list"; heading: string; intro: string; items: string[] }
  | { kind: "prose"; heading: string; paragraphs: string[] }
  | { kind: "table"; heading: string; intro?: string; columns: string[]; rows: string[][] };

export interface PageContent {
  /** Document title, without the brand suffix. */
  title: string;
  description: string;
  heading: string;
  lead: string;
  sections: Section[];
  faqs?: [question: string, answer: string][];
  related: string[];
  /** Set when a capability is roadmap or unsupported. Shown as a notice. */
  notice?: string;
}
