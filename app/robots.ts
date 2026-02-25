import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://tranhoaihuong.vercel.app/sitemap.xml",
    host: "https://tranhoaihuong.vercel.app",
  };
}
