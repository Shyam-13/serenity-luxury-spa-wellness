export function scrollToSection(selector) {
  const target = typeof selector === 'string' ? document.querySelector(selector) : selector;
  if (!target) return;

  if (window.__serenityLenis) {
    window.__serenityLenis.scrollTo(target, { duration: 1.25 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
