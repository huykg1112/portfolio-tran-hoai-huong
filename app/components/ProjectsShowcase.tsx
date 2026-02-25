import { profile } from "@/data/profile";
import { MapPin, Calendar, Layers } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/app/components/ui/AnimateOnView";

const typeColors: Record<string, { bg: string; text: string }> = {
  "Mô hình sinh học": { bg: "#E8F5EE", text: "#2D6A4F" },
  "Chuỗi giá trị": { bg: "#FEF3C7", text: "#B45309" },
  "Khảo nghiệm": { bg: "#EFF6FF", text: "#1D4ED8" },
  "Đào tạo": { bg: "#F5F3FF", text: "#7C3AED" },
};

export default function ProjectsShowcase() {
  return (
    <section
      id="du-an"
      aria-labelledby="projects-title"
      className="py-20 lg:py-28"
      style={{ background: "#F8F4E9" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "#E8F5EE", color: "#2D6A4F" }}
          >
            Dự án & Mô hình
          </div>
          <h2
            id="projects-title"
            className="text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
          >
            Công trình nổi bật
          </h2>
          <p style={{ color: "#8B5E3C" }}>
            Những dự án thực chiến góp phần phát triển nông nghiệp bền vững Việt Nam
          </p>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 gap-6">
          {profile.projects.map((project) => {
            const typeColor = typeColors[project.type] ?? { bg: "#E8F5EE", text: "#2D6A4F" };
            return (
              <StaggerItem key={project.id}>
              <article
                className="rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
                style={{
                  background: "white",
                  border: "1px solid #EDE8D5",
                  boxShadow: "0 2px 8px rgba(45,106,79,0.05)",
                }}
              >
                {/* Header stripe */}
                <div
                  className="h-2"
                  style={{ background: "linear-gradient(90deg, #2D6A4F, #F5C518)" }}
                  aria-hidden="true"
                />
                <div className="p-6">
                  {/* Type badge */}
                  <span
                    className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4"
                    style={{ background: typeColor.bg, color: typeColor.text }}
                  >
                    {project.type}
                  </span>

                  <h3
                    className="text-lg font-bold mb-3"
                    style={{ color: "#1A3C2B" }}
                  >
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#4A5568" }}>
                    {project.description}
                  </p>

                  {/* Meta info */}
                  <dl className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-1" style={{ color: "#8B5E3C" }}>
                      <Calendar size={14} aria-hidden="true" />
                      <dt className="sr-only">Năm</dt>
                      <dd>{project.year}</dd>
                    </div>
                    <div className="flex items-center gap-1" style={{ color: "#8B5E3C" }}>
                      <MapPin size={14} aria-hidden="true" />
                      <dt className="sr-only">Địa điểm</dt>
                      <dd>{project.location}</dd>
                    </div>
                    <div className="flex items-center gap-1" style={{ color: "#8B5E3C" }}>
                      <Layers size={14} aria-hidden="true" />
                      <dt className="sr-only">Quy mô</dt>
                      <dd className="font-semibold" style={{ color: "#2D6A4F" }}>{project.scale}</dd>
                    </div>
                  </dl>
                </div>
              </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
