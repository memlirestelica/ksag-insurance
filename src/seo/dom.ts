export function upsertMeta(
  attr: "name" | "property" | "http-equiv",
  key: string,
  content: string,
) {
  const selector = `meta[${attr}="${CSS.escape(key)}"]`;
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function removeMetas(attr: "name" | "property", prefix: string) {
  document.head
    .querySelectorAll(`meta[${attr}^="${CSS.escape(prefix)}"]`)
    .forEach((node) => node.remove());
}

export function upsertLink(attrs: Record<string, string>) {
  const parts = Object.entries(attrs)
    .filter(([key]) => key !== "href")
    .map(([key, value]) => `[${key}="${CSS.escape(value)}"]`)
    .join("");
  const selector = `link${parts}`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    for (const [key, value] of Object.entries(attrs)) {
      if (key !== "href") el.setAttribute(key, value);
    }
    document.head.appendChild(el);
  }
  el.href = attrs.href;
}

export function removeLinks(rel: string, extra?: string) {
  const selector = extra
    ? `link[rel="${CSS.escape(rel)}"]${extra}`
    : `link[rel="${CSS.escape(rel)}"]`;
  document.head.querySelectorAll(selector).forEach((node) => node.remove());
}

export function upsertJsonLd(id: string, data: unknown) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}
