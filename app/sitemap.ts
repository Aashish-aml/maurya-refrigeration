import type { MetadataRoute } from "next";
import { appliances } from "@/lib/parts";
import { shop } from "@/lib/shop";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: shop.url, changeFrequency: "monthly", priority: 1 },
    { url: `${shop.url}/parts`, changeFrequency: "monthly", priority: 0.8 },
    ...appliances.map((appliance) => ({
      url: `${shop.url}/parts/${appliance.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
