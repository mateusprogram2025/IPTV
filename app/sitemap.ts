import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://iptvplaybrasil.com.br";
  const routes = ["", "/termos", "/privacidade", "/cancelamento", "/reembolso", "/sobre", "/contato"];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
  }));
}