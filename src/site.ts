export const LINKS = {
  github: "https://github.com/priyamanna13",
  linkedin: "https://linkedin.com/in/priya-manna-387284375",
  email: "mailto:priyamanna1307@gmail.com",
  resume: "#",
};

export const NAV = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "About Me", href: "#about" },
  { label: "Resume", href: LINKS.resume },
  { label: "Contact", href: "#contact" },
];

// No resume file ships with the portfolio yet, so RESUME falls back to the
// education/recognition block instead of a dead "#" link. Point LINKS.resume
// at a PDF or URL and this menu item follows it automatically.
const RESUME_HREF = LINKS.resume === "#" ? "#about" : LINKS.resume;

export const BUBBLE_MENU_ITEMS = [
  {
    label: "HOME",
    href: "#top",
    ariaLabel: "Home",
    rotation: -8,
    hoverStyles: { bgColor: "#0E0E0C", textColor: "#FAFAF8" },
  },
  {
    label: "WORK",
    href: "#work",
    ariaLabel: "Work",
    rotation: 8,
    hoverStyles: { bgColor: "#0E0E0C", textColor: "#FAFAF8" },
  },
  {
    label: "ABOUT ME",
    href: "#about",
    ariaLabel: "About Me",
    rotation: 8,
    hoverStyles: { bgColor: "#0E0E0C", textColor: "#FAFAF8" },
  },
  {
    label: "RESUME",
    href: RESUME_HREF,
    ariaLabel:
      RESUME_HREF === "#about"
        ? "Resume — education and recognition"
        : "Resume",
    rotation: 8,
    hoverStyles: { bgColor: "#0E0E0C", textColor: "#FAFAF8" },
  },
  {
    label: "CONTACT",
    href: "#contact",
    ariaLabel: "Contact",
    rotation: -8,
    hoverStyles: { bgColor: "#0E0E0C", textColor: "#FAFAF8" },
  },
];
