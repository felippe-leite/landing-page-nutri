export function scrollToSection(href: string) {
  const id = href.startsWith("#") ? href.slice(1) : href;
  const section = document.getElementById(id);

  if (!section) return;

  section.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
}
