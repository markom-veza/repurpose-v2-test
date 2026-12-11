// Data shapes for the V2 header (src/components/v2/Nav.astro).
export type Link = { label: string; href?: string; tbc?: string; desc?: string; icon?: string };
export type Column = { heading?: string; items: Link[]; chips?: Link[]; cta?: Link };
export type Menu = {
  id: string;
  label: string;
  width: string; // desktop panel width
  featured?: Link;
  columns?: Column[];
  list?: Link[];
  footer?: Link; // e.g. the "Looking for plastic recovery?" cross-link
};
