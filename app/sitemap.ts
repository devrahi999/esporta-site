import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/download",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
    "/account-deletion",
    "/safety-standards",
  ];
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${site.domain}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
