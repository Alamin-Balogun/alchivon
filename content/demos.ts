export type Demo = {
  slug: string;
  title: string;
  summary: string;
  demonstrates: string;
  stack: string[];
  liveUrl: string;
  images: string[];
};

export const DEMOS: Demo[] = [
  {
    slug: "demo-storefront",
    title: "Storefront demo",
    summary: "A fast product landing page with a clean checkout-style flow.",
    demonstrates:
      "Responsive layout, fast first load, and a conversion-focused single page.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com",
    images: ["/logo.jpg"],
  },
  {
    slug: "demo-dashboard",
    title: "Dashboard demo",
    summary: "A simple analytics dashboard showing data-dense UI done calmly.",
    demonstrates: "Clear data display, tabular numbers, and readable dense layouts.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com",
    images: ["/logo.jpg"],
  },
];

export function getDemo(slug: string): Demo | undefined {
  return DEMOS.find((d) => d.slug === slug);
}
