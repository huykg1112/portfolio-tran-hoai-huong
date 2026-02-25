import type { Metadata } from "next";
import { profile } from "@/data/profile";

const BASE_URL = "https://tranhoaihuong.vercel.app";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${profile.name} — Chuyên gia NCO BVTV ĐBSCL`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Chuyên gia thương mại hóa sản phẩm BVTV sinh học với hơn 10 năm kinh nghiệm tại ĐBSCL. Khảo nghiệm lúa, cây ăn trái, cây công nghiệp. Khu vực: Cần Thơ – Sóc Trăng – Hậu Giang – Bạc Liêu – Cà Mau.",
  keywords: [
    "Trần Hoài Hưởng",
    "NCO BVTV",
    "Nhân viên thương mại hóa sản phẩm",
    "Khảo nghiệm thuốc BVTV",
    "Nông nghiệp ĐBSCL",
    "Thuốc BVTV sinh học",
    "ADC Agriculture",
    "Cần Thơ nông nghiệp",
    "Sầu riêng BVTV",
    "Lúa gạo Đồng bằng sông Cửu Long",
    "New Crop Officer Vietnam",
    "Chuyên gia nông học Việt Nam",
  ],
  authors: [{ name: profile.name, url: BASE_URL }],
  creator: profile.name,
  publisher: profile.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "profile",
    locale: "vi_VN",
    url: BASE_URL,
    siteName: `${profile.name} — NCO Portfolio`,
    title: `${profile.name} — Chuyên gia Thương mại hóa Sản phẩm BVTV`,
    description:
      "Portfolio chuyên nghiệp của Trần Hoài Hưởng — 10+ năm khảo nghiệm và thương mại hóa sản phẩm BVTV tại ĐBSCL.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — NCO BVTV ĐBSCL`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — NCO BVTV ĐBSCL`,
    description: "10+ năm khảo nghiệm thuốc BVTV và thương mại hóa sản phẩm nông nghiệp Việt Nam.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: BASE_URL,
    languages: { "vi-VN": BASE_URL },
  },
  verification: {
    google: "google-site-verification-placeholder",
  },
};
