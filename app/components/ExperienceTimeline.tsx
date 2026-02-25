import { profile } from "@/data/profile";
import { CheckCircle, Star, MapPin } from "lucide-react";
import AnimateOnView from "@/app/components/ui/AnimateOnView";

export default function ExperienceTimeline() {
  return (
    <section
      id="kinh-nghiem"
      aria-labelledby="exp-title"
      className="py-20 lg:py-28"
      style={{ background: "#F8F4E9" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimateOnView className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "#E8F5EE", color: "#2D6A4F" }}
          >
            Kinh nghiệm
          </div>
          <h2
            id="exp-title"
            className="text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
          >
            Hành trình 10+ năm
          </h2>
          <p style={{ color: "#8B5E3C" }}>
            Từ Marketing thực địa đến Chuyên gia Thương mại hóa sản phẩm BVTV
          </p>
        </AnimateOnView>

        {/* Timeline */}
        <ol className="relative pl-12" aria-label="Lịch sử làm việc">
          {/* Vertical line */}
          <div className="timeline-line" aria-hidden="true" />

          {profile.experience.map((exp) => (
            <AnimateOnView as="li" key={exp.id} className="relative mb-12 last:mb-0" delay={0.1}>
              {/* Dot */}
              <div
                className="absolute left-[-1.65rem] top-1 w-5 h-5 rounded-full border-4 flex-shrink-0"
                style={{
                  background: exp.type === "current" ? "#F5C518" : "white",
                  borderColor: "#2D6A4F",
                  boxShadow: "0 0 0 4px #F8F4E9",
                }}
                aria-hidden="true"
              />

              {/* Card */}
              <article
                className="rounded-2xl overflow-hidden"
                style={{
                  background: "white",
                  border: exp.type === "current" ? "2px solid #2D6A4F" : "1px solid #EDE8D5",
                  boxShadow: "0 2px 12px rgba(45,106,79,0.06)",
                }}
              >
                {/* Card header */}
                <header
                  className="px-6 py-5"
                  style={{
                    background: exp.type === "current"
                      ? "linear-gradient(135deg, #2D6A4F, #1A3C2B)"
                      : "#F8F4E9",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3
                        className="text-lg font-bold"
                        style={{ color: exp.type === "current" ? "white" : "#1A3C2B" }}
                      >
                        {exp.role}
                      </h3>
                      <p
                        className="text-sm font-medium mt-1"
                        style={{ color: exp.type === "current" ? "rgba(200,230,213,0.9)" : "#8B5E3C" }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <time
                      className="inline-flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full flex-shrink-0"
                      style={{
                        background: exp.type === "current" ? "rgba(245,197,24,0.2)" : "#E8F5EE",
                        color: exp.type === "current" ? "#F5C518" : "#2D6A4F",
                      }}
                    >
                      {exp.period}
                    </time>
                  </div>
                </header>

                {/* Card body */}
                <div className="px-6 py-5">
                  <ul className="space-y-2 mb-5" role="list">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "#4A5568" }}>
                        <CheckCircle
                          size={15}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: "#2D6A4F" }}
                          aria-hidden="true"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {/* Crops/Regions */}
                  {exp.crops && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#8B5E3C" }}>
                        Cây trồng khảo nghiệm
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.crops.map((c) => (
                          <span
                            key={c}
                            className="text-xs px-2 py-1 rounded-full"
                            style={{ background: "#E8F5EE", color: "#2D6A4F" }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {exp.regions && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: "#8B5E3C" }}>
                        Khu vực triển khai
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.regions.map((r) => (
                          <span
                            key={r}
                            className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full"
                            style={{ background: "#FEF3C7", color: "#B45309" }}
                          >
                            <MapPin size={10} aria-hidden="true" />
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Awards */}
                  {exp.awards && exp.awards.length > 0 && (
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid #EDE8D5" }}>
                      <div className="flex flex-wrap gap-2">
                        {exp.awards.map((a) => (
                          <span
                            key={a}
                            className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full"
                            style={{ background: "rgba(245,197,24,0.15)", color: "#B45309" }}
                          >
                            <Star size={11} aria-hidden="true" />
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            </AnimateOnView>
          ))}
        </ol>
      </div>
    </section>
  );
}
