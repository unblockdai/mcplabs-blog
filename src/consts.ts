// Global site data. Import from anywhere with `import { ... } from '../consts'`.

// WORKING NAME: confirm the brand before launch.
export const SITE_TITLE = "MCP Labs";
export const SITE_DESCRIPTION =
  "We make websites and APIs usable by AI agents: audit how agents read and act on your site, fix the gaps safely, and prove it with a real agent task.";

// PLACEHOLDER: replace with a mailbox the business monitors before launch.
export const CONTACT_EMAIL = "hello@example.com";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/audit", label: "Free first look" },
  { href: "/blog", label: "Playbook" },
  { href: "/about", label: "About" },
] as const;
