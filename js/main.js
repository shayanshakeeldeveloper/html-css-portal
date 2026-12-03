(() => {
  document.addEventListener("DOMContentLoaded", () => {
    // Highlight the current page in the main navigation when a matching link exists.
    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".main-nav a").forEach(link => {
      const target = link.getAttribute("href") || "";
      if (target.endsWith("/" + current) || (current === "index.html" && target === "index.html")) {
        link.setAttribute("aria-current", "page");
      }
    });
    // Keep external links safe when they open a new tab.
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
      const rel = new Set((link.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
      rel.add("noopener");
      link.setAttribute("rel", [...rel].join(" "));
    });
  });
})();
