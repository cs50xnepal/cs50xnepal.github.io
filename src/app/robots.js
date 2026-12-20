import { site } from "@/data/links";

export default function robots() {
  const baseUrl = site.url.replace(/\/+$/, "");
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${baseUrl}/sitemap.xml` };
}
