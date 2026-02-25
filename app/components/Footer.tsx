import { profile } from "@/data/profile";
import { Sprout, Phone, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      style={{ background: "#091510", borderTop: "1px solid rgba(255,255,255,0.06)" }}
      aria-label="Footer"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ background: "#F5C518" }}
                aria-hidden="true"
              >
                <Sprout size={18} style={{ color: "#1A3C2B" }} />
              </div>
              <span className="font-bold text-white">{profile.name}</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "rgba(200,230,213,0.5)" }}>
              {profile.title}
              <br />
              {profile.region}
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "rgba(200,230,213,0.7)" }}>
              Điều hướng
            </h3>
            <ul className="space-y-2" role="list">
              {[
                ["#gioi-thieu", "Giới thiệu"],
                ["#kinh-nghiem", "Kinh nghiệm"],
                ["#ky-nang", "Kỹ năng"],
                ["#du-an", "Dự án"],
                ["#faq", "FAQ"],
                ["#lien-he", "Liên hệ"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm transition-colors footer-nav-link"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="not-italic">
            <h3 className="text-sm font-semibold mb-4" style={{ color: "rgba(200,230,213,0.7)" }}>
              Liên hệ
            </h3>
            <div className="space-y-3">
              <a
                href={`tel:${profile.phone}`}
                className="flex items-center gap-2 text-sm transition-colors footer-nav-link min-h-[36px]"
                aria-label={`Gọi ${profile.phone}`}
              >
                <Phone size={14} aria-hidden="true" />
                {profile.phone}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 text-sm transition-colors footer-nav-link min-h-[36px]"
                aria-label={`Email ${profile.email}`}
              >
                <Mail size={14} aria-hidden="true" />
                {profile.email}
              </a>
            </div>
          </address>
        </div>

        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-8"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-xs" style={{ color: "rgba(200,230,213,0.3)" }}>
            © {year} {profile.name}. Portfolio cá nhân.
          </p>
          <p className="text-xs" style={{ color: "rgba(200,230,213,0.3)" }}>
            Được xây dựng với Next.js · Triển khai trên Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
