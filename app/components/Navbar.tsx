"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sprout } from "lucide-react";

const navLinks = [
  { href: "#gioi-thieu", label: "Giới thiệu" },
  { href: "#kinh-nghiem", label: "Kinh nghiệm" },
  { href: "#ky-nang", label: "Kỹ năng" },
  { href: "#du-an", label: "Dự án" },
  { href: "#thanh-tich", label: "Thành tích" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(26, 60, 43, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "none",
      }}
    >
      <nav
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16"
        aria-label="Điều hướng chính"
      >
        {/* Logo */}
        <a
          href="#trang-chu"
          className="flex items-center gap-2 font-bold text-white"
          aria-label="Trang chủ — Trần Hoài Hưởng"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: "#F5C518" }}
            aria-hidden="true"
          >
            <Sprout size={16} style={{ color: "#1A3C2B" }} />
          </div>
          <span className="hidden sm:block text-sm font-semibold" style={{ color: "rgba(200,230,213,0.9)" }}>
            Trần Hoài Hưởng
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[36px] flex items-center"
                style={{ color: "rgba(200,230,213,0.85)" }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = "white";
                  (e.target as HTMLElement).style.background = "rgba(255,255,255,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = "rgba(200,230,213,0.85)";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="#lien-he"
          className="hidden lg:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold transition-transform hover:scale-105 active:scale-95 min-h-[40px]"
          style={{ background: "#F5C518", color: "#1A3C2B" }}
        >
          Liên hệ
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg"
          style={{ color: "white" }}
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden px-4 pb-4"
          style={{ background: "rgba(26, 60, 43, 0.98)", borderTop: "1px solid rgba(255,255,255,0.1)" }}
          role="navigation"
          aria-label="Menu di động"
        >
          <ul className="space-y-1 py-3" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-lg text-sm font-medium min-h-[44px] flex items-center"
                  style={{ color: "rgba(200,230,213,0.9)" }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#lien-he"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center px-4 py-3 rounded-full text-sm font-semibold min-h-[48px] flex items-center justify-center"
            style={{ background: "#F5C518", color: "#1A3C2B" }}
          >
            Liên hệ ngay
          </a>
        </div>
      )}
    </header>
  );
}
