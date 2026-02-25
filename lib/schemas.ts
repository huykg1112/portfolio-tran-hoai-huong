import { profile } from "@/data/profile";

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://tranhoaihuong.vercel.app/#person",
    name: profile.name,
    alternateName: profile.nameEn,
    jobTitle: profile.title,
    description: profile.summary,
    telephone: `+84${profile.phone.replace(/^0/, "").replace(/\s/g, "")}`,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Giồng Riềng",
      addressRegion: "An Giang",
      addressCountry: "VN",
    },
    worksFor: {
      "@type": "Organization",
      name: "Công ty TNHH ADC",
      "@id": "https://tranhoaihuong.vercel.app/#organization",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Đại học Cần Thơ",
      sameAs: "https://www.ctu.edu.vn",
    },
    areaServed: [
      "Cần Thơ",
      "Sóc Trăng",
      "Hậu Giang",
      "Bạc Liêu",
      "Cà Mau",
      "An Giang",
      "Đồng Tháp",
      "Tiền Giang",
    ],
    knowsAbout: [
      "Bảo vệ thực vật (BVTV)",
      "Nông học",
      "Khảo nghiệm thuốc trừ sâu",
      "Thương mại hóa sản phẩm nông nghiệp",
      "Nông nghiệp sinh học",
      "ĐBSCL",
      "Sầu riêng",
      "Lúa gạo Việt Nam",
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", name: "Cử nhân Nông học, Đại học Cần Thơ" },
    ],
    award: profile.awards.map((a) => `${a.title} ${a.year} — ${a.company}`),
    sameAs: [],
    url: "https://tranhoaihuong.vercel.app",
  };
}

export function getFAQSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: profile.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function getProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://tranhoaihuong.vercel.app/#profilepage",
    name: `Portfolio — ${profile.name}`,
    description: profile.summary,
    mainEntity: { "@id": "https://tranhoaihuong.vercel.app/#person" },
    dateModified: new Date().toISOString(),
    inLanguage: "vi-VN",
    about: { "@id": "https://tranhoaihuong.vercel.app/#person" },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
