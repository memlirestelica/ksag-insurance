import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import type { Lang } from "../i18n/types";
import { SITE, absoluteAsset, absoluteUrl, normalizePath } from "../seo/config";
import { getPageSeo } from "../seo/copy";
import { removeLinks, upsertJsonLd, upsertLink, upsertMeta } from "../seo/dom";
import { buildPageGraph } from "../seo/jsonld";

const ogLocale: Record<Lang, string> = {
  de: "de_CH",
  fr: "fr_CH",
  it: "it_CH",
  en: "en_CH",
};

function withLang(path: string, lang: Lang) {
  const url = new URL(absoluteUrl(path));
  if (lang === SITE.defaultLang) url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  return url.toString();
}

export function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();

  useEffect(() => {
    const path = normalizePath(pathname);
    const seo = getPageSeo(lang, path);
    const canonical = withLang(path, lang);
    const image = absoluteAsset(SITE.ogImagePath);

    document.title = seo.title;

    upsertMeta("name", "description", seo.description);
    upsertMeta(
      "name",
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    );
    upsertMeta("name", "author", SITE.legalName);
    upsertMeta("name", "theme-color", "#0f6e62");
    upsertMeta("name", "geo.region", "CH-ZH");
    upsertMeta("name", "geo.placename", SITE.locality);
    upsertMeta("name", "geo.position", `${SITE.geo.lat};${SITE.geo.lng}`);
    upsertMeta("name", "ICBM", `${SITE.geo.lat}, ${SITE.geo.lng}`);
    upsertMeta("name", "format-detection", "telephone=yes");

    if (seo.keywords?.length) {
      upsertMeta("name", "keywords", seo.keywords.join(", "));
    } else {
      document.head.querySelector('meta[name="keywords"]')?.remove();
    }

    upsertMeta("property", "og:type", path === "/" ? "website" : "article");
    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:locale", ogLocale[lang]);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:alt", SITE.tagline[lang]);

    document.head
      .querySelectorAll('meta[property="og:locale:alternate"]')
      .forEach((node) => node.remove());
    for (const code of SITE.languages) {
      if (code === lang) continue;
      const el = document.createElement("meta");
      el.setAttribute("property", "og:locale:alternate");
      el.content = ogLocale[code];
      document.head.appendChild(el);
    }

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);
    upsertMeta("name", "twitter:image", image);

    upsertLink({ rel: "canonical", href: canonical });

    removeLinks("alternate", "[hreflang]");
    for (const code of SITE.languages) {
      upsertLink({
        rel: "alternate",
        hreflang: code,
        href: withLang(path, code),
      });
    }
    upsertLink({
      rel: "alternate",
      hreflang: "x-default",
      href: withLang(path, SITE.defaultLang),
    });

    upsertJsonLd("ksag-jsonld", buildPageGraph(lang, path));
  }, [pathname, lang]);

  return null;
}
