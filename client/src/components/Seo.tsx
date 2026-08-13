import { useEffect } from "react";

type SchemaValue = Record<string, unknown> | Array<Record<string, unknown>>;

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  schema?: SchemaValue;
};

export const siteUrl = "https://trbmarketing.com.br";

export const organizationNode = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "TRB Marketing",
  url: siteUrl,
  email: "contato@trbmarketing.com.br",
  telephone: "+55-11-99987-2384",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-11-99987-2384",
    contactType: "sales",
    areaServed: "BR",
    availableLanguage: "pt-BR",
  },
};

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
}

/** Metadados por rota da TRB: canonical, redes sociais e dados estruturados. */
export default function Seo({ title, description, path = "/", type = "website", schema }: SeoProps) {
  useEffect(() => {
    const canonicalUrl = new URL(path, siteUrl).toString();
    document.title = title;

    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[name="robots"]', { name: "robots", content: "index,follow,max-image-preview:large" });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: type });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    document.getElementById("trb-seo-schema")?.remove();
    if (schema) {
      const script = document.createElement("script");
      script.id = "trb-seo-schema";
      script.type = "application/ld+json";
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => document.getElementById("trb-seo-schema")?.remove();
  }, [description, path, schema, title, type]);

  return null;
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: new URL(path, siteUrl).toString(),
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "BR",
    availableLanguage: "pt-BR",
  };
}
