/* Mobile menu toggle and highlighting the nav link of the section in view */
(() => {
  const nav = $("nav"),
    m = $("#menu");
  m.onclick = () => m.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.onclick = () => {
    nav.classList.remove("open");
    m.setAttribute("aria-expanded", false);
  };
  const o = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting)
          $$("nav a").forEach((a) => a.classList.toggle("on", a.hash == "#" + e.target.id));
      }),
    { rootMargin: "-45% 0px -50%" },
  );
  $$("#home,section[id]").forEach((s) => o.observe(s));
})();
