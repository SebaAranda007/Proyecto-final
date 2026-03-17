document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    ".animate, .animate-left, .animate-right"
  );

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target); // anima solo una vez
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  elements.forEach(el => observer.observe(el));
});