/**
 * Smoothly scrolls to a section by id, offsetting for the fixed navbar
 * height so the section heading isn't hidden underneath it.
 *
 * @param {string} id - target element id, without the leading '#'
 * @param {number} offset - extra offset in px (defaults to navbar height)
 */
export function scrollToSection(id, offset = 80) {
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}