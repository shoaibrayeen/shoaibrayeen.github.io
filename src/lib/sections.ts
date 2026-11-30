// The page's section order and the nav labels that point at them. One list, so
// Index (composition), Header (nav + scroll-spy) and the tests cannot drift.
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Awards' },
  { id: 'hobbies', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
] as const;

// Every section is reachable from the nav — on the old page, Achievements and
// Hobbies had no nav entry at all.
export const NAV_SECTIONS = SECTIONS;

export const SECTION_IDS = SECTIONS.map((section) => section.id);
