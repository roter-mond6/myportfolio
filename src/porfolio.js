// Scroll reveal: sections start blurry/faded, then sharpen into view as the user scrolls to them.

export function initScrollReveal() {
  const sections = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          // once revealed, stop watching it — no need to re-trigger on scroll back up
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15, // fires when ~15% of the section is visible
      rootMargin: "0px 0px -50px 0px", // triggers slightly before it fully enters
    },
  );

  sections.forEach((section) => observer.observe(section));

  // cleanup function, useful if called inside a React useEffect
  return () => observer.disconnect();
}
