(() => {
  const tree = document.querySelector("#file-tree");
  const documentPane = document.querySelector("#document");
  const allowedDocuments = new Set(["index.md", "project-status.md", "infinitie.md"]);
  const markdown = window.markdownit
    ? window.markdownit({ html: false, breaks: false, linkify: false, typographer: false })
        .enable("table")
    : null;
  let renderSequence = 0;

  if (window.matchMedia("(max-width: 48rem)").matches) {
    document.querySelector(".explorer-disclosure").open = false;
  }

  function currentDocument() {
    const requested = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    return [...allowedDocuments].find((path) =>
      requested === path || requested.startsWith(`${path}#`)
    ) || "index.md";
  }

  function currentHeading() {
    const requested = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    const path = [...allowedDocuments].find((item) =>
      requested === item || requested.startsWith(`${item}#`)
    );
    return path ? requested.slice(path.length + 1) : "";
  }

  function setCurrentLink(path) {
    tree.querySelectorAll("[data-doc]").forEach((link) => {
      if (link.dataset.doc === path) {
        link.setAttribute("aria-current", "page");
        link.closest("details")?.setAttribute("open", "");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function resolveDocumentLinks(path) {
    const documentUrl = new URL(`docs/${path}`, location.href);

    documentPane.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      const target = new URL(href, documentUrl);
      if (target.origin === location.origin && target.pathname.endsWith(".md")) {
        const targetPath = target.pathname.slice(new URL("docs/", location.href).pathname.length);
        if (allowedDocuments.has(targetPath)) {
          link.href = `#/` + encodeURIComponent(targetPath) + target.hash;
        }
      } else {
        link.href = target.href;
      }
    });

    documentPane.querySelectorAll("img[src]").forEach((image) => {
      image.src = new URL(image.getAttribute("src"), documentUrl).href;
    });
  }

  async function renderDocument() {
    const sequence = ++renderSequence;
    const path = currentDocument();
    setCurrentLink(path);
    documentPane.setAttribute("aria-busy", "true");

    if (!markdown) {
      documentPane.innerHTML = "<h1>Documentation unavailable</h1><p>The Markdown renderer could not be loaded. Check your connection and reload this page.</p>";
      documentPane.setAttribute("aria-busy", "false");
      return;
    }

    try {
      const response = await fetch(`docs/${path}`);
      if (!response.ok) throw new Error(`Could not load ${path}`);

      const source = await response.text();
      if (sequence !== renderSequence) return;
      documentPane.innerHTML = markdown.render(source);
      resolveDocumentLinks(path);
      addHeadingIds();
      const heading = documentPane.querySelector("h1");
      document.title = `${heading?.textContent || "Documentation"} — Fir`;
      documentPane.setAttribute("aria-busy", "false");
      const fragment = currentHeading();
      if (fragment) {
        document.getElementById(fragment)?.scrollIntoView();
      } else if (location.hash) {
        window.scrollTo(0, 0);
      }
    } catch {
      if (sequence !== renderSequence) return;
      documentPane.innerHTML = "<h1>Document unavailable</h1><p>This Markdown file could not be loaded.</p>";
      documentPane.setAttribute("aria-busy", "false");
    }
  }

  function addHeadingIds() {
    const usedIds = new Set();
    documentPane.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach((heading) => {
      const base = heading.textContent
        .toLowerCase()
        .trim()
        .replace(/[^\p{L}\p{N}\s-]/gu, "")
        .replace(/\s+/g, "-");
      let id = base || "section";
      let suffix = 2;
      while (usedIds.has(id)) id = `${base}-${suffix++}`;
      usedIds.add(id);
      heading.id = id;
    });
  }

  tree.addEventListener("click", (event) => {
    const link = event.target.closest("[data-doc]");
    if (!link) return;
    event.preventDefault();
    const path = link.dataset.doc;
    if (location.hash !== `#/${path}`) {
      location.hash = `/${path}`;
    } else {
      renderDocument();
    }
  });

  documentPane.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    const destination = link.getAttribute("href");
    if (destination?.startsWith("#/")) {
      event.preventDefault();
      location.hash = destination.slice(1);
    }
  });

  window.addEventListener("hashchange", renderDocument);
  if (!location.hash) history.replaceState(null, "", "#/index.md");
  renderDocument();
})();
