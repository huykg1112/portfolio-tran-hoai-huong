import { profile } from "@/data/profile";
import { FlaskConical, TrendingUp, Users, CheckCircle } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/app/components/ui/AnimateOnView";

const iconMap = {
  flask: FlaskConical,
  "trending-up": TrendingUp,
  users: Users,
};

const colors = [
  { bg: "#E8F5EE", border: "#95CEB0", heading: "#2D6A4F", icon: "#2D6A4F", iconBg: "rgba(45,106,79,0.1)" },
  { bg: "#FEF3C7", border: "#FCD34D", heading: "#B45309", icon: "#D97706", iconBg: "rgba(245,197,24,0.15)" },
  { bg: "#EFF6FF", border: "#93C5FD", heading: "#1D4ED8", icon: "#3B82F6", iconBg: "rgba(59,130,246,0.1)" },
];

export default function SkillsGrid() {
  const skillGroups = Object.values(profile.skills);

  return (
    <section
      id="ky-nang"
      aria-labelledby="skills-title"
      className="py-20 lg:py-28"
      style={{ background: "white" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "#E8F5EE", color: "#2D6A4F" }}
          >
            Kỹ năng
          </div>
          <h2
            id="skills-title"
            className="text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
          >
            Năng lực chuyên môn
          </h2>
          <p style={{ color: "#8B5E3C" }}>
            Ba nhóm kỹ năng cốt lõi xây dựng qua 10 năm thực chiến
          </p>
        </div>

        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => {
            const Icon = iconMap[group.icon as keyof typeof iconMap] ?? Users;
            const c = colors[i % colors.length];
            return (
              <StaggerItem key={group.label}>
              <article
                className="rounded-2xl p-6"
                style={{ background: c.bg, border: `1px solid ${c.border}` }}
              >
                <header className="mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: c.iconBg }}
                    aria-hidden="true"
                  >
                    <Icon size={22} style={{ color: c.icon }} />
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: c.heading }}>
                    {group.label}
                  </h3>
                </header>
                <ul className="space-y-3" role="list">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm"
                      style={{ color: "#374151" }}
                    >
                      <CheckCircle
                        size={15}
                        className="flex-shrink-0 mt-0.5"
                        style={{ color: c.icon }}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
