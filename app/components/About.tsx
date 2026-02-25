import { profile } from "@/data/profile";
import { Leaf } from "lucide-react";
import AnimateOnView from "@/app/components/ui/AnimateOnView";

export default function About() {
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="about-title"
      className="py-20 lg:py-28"
      style={{ background: "white" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — visual */}
          <AnimateOnView variant="slide-left" className="relative order-2 lg:order-1">
            <div
              className="relative rounded-3xl overflow-hidden aspect-[4/5] flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2D6A4F 0%, #1A3C2B 100%)" }}
            >
              {/* Placeholder avatar với initials */}
              <div className="text-center" aria-hidden="true">
                <div
                  className="w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center text-5xl font-bold"
                  style={{ background: "rgba(245,197,24,0.2)", color: "#F5C518", fontFamily: "Playfair Display, serif" }}
                >
                  TH
                </div>
                <p className="text-sm font-medium" style={{ color: "rgba(200,230,213,0.6)" }}>
                  Trần Hoài Hưởng
                </p>
              </div>

              {/* Floating badge */}
              <div
                className="absolute bottom-6 left-6 right-6 rounded-2xl p-4"
                style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "#F5C518" }}
                  >
                    <Leaf size={18} style={{ color: "#1A3C2B" }} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">ADC Company</p>
                    <p className="text-xs" style={{ color: "rgba(200,230,213,0.7)" }}>
                      2015 – 2026 · ĐBSCL
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Accent dot */}
            <div
              className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-30 -z-10"
              style={{ background: "#F5C518" }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full opacity-20 -z-10"
              style={{ background: "#8B5E3C" }}
              aria-hidden="true"
            />
          </AnimateOnView>

          {/* Right — content */}
          <AnimateOnView variant="fade-up" delay={0.15} className="order-1 lg:order-2">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "#E8F5EE", color: "#2D6A4F" }}
            >
              <span>Về tôi</span>
            </div>

            <h2
              id="about-title"
              className="text-4xl lg:text-5xl font-bold mb-6"
              style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
            >
              Chuyên gia NCO <span style={{ color: "#2D6A4F" }}>BVTV</span> tại{" "}
              <span style={{ color: "#F5C518" }}>ĐBSCL</span>
            </h2>

            <p className="text-lg leading-relaxed mb-6" style={{ color: "#4A5568" }}>
              {profile.summary}
            </p>

            {/* Key facts */}
            <dl className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: "Ngày sinh", value: profile.dob },
                { label: "Địa chỉ", value: profile.location },
                { label: "Chuyên ngành", value: "Nông học — ĐH Cần Thơ" },
                { label: "Khu vực", value: "Cần Thơ – ĐBSCL" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-3" style={{ background: "#F8F4E9" }}>
                  <dt className="text-xs font-medium mb-1" style={{ color: "#8B5E3C" }}>
                    {item.label}
                  </dt>
                  <dd className="text-sm font-semibold" style={{ color: "#1A3C2B" }}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-transform hover:scale-105 active:scale-95 min-h-[44px]"
                style={{ background: "#2D6A4F", color: "white" }}
                aria-label={`Gọi ngay ${profile.phone}`}
              >
                Gọi ngay
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all hover:scale-105 active:scale-95 min-h-[44px]"
                style={{ border: "2px solid #2D6A4F", color: "#2D6A4F" }}
                aria-label={`Email ${profile.email}`}
              >
                Gửi email
              </a>
            </div>
          </AnimateOnView>
        </div>
      </div>
    </section>
  );
}
