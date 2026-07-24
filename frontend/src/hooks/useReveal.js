import { useEffect, useRef } from "react";

// Adds "in-view" class to elements with the .reveal class once they
// scroll into the viewport. Respects prefers-reduced-motion implicitly
// since the CSS transition is disabled in that case anyway.
export default function useReveal() {
  const scopeRef = useRef(null);

  useEffect(() => {
    const scope = scopeRef.current || document;
    const els = scope.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -8% 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return scopeRef;
}
