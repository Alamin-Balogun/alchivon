import { SITE } from "@/content/site";

export function mailtoStartProject(): string {
  const subject = encodeURIComponent("Project inquiry — Alchivon");
  const body = encodeURIComponent(
    "Hi Alchivon,\n\nI'd like to talk about a project.\n\nWhat I need:\nTimeline:\nBudget range:\n"
  );
  return `mailto:${SITE.email}?subject=${subject}&body=${body}`;
}

export function whatsappHref(): string {
  return `https://wa.me/${SITE.whatsappNumber}`;
}
