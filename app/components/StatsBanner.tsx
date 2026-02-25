import { profile } from "@/data/profile";
import { Calendar, MapPin, Leaf, Trophy } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/app/components/ui/AnimateOnView";

const iconMap = {
  calendar: Calendar,
  "map-pin": MapPin,
  leaf: Leaf,
  trophy: Trophy,
};

export default function StatsBanner() {
  return (
    <section
      aria-label="Thống kê nổi bật"
      style={{ background: "linear-gradient(135deg, #2D6A4F, #1A3C2B)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {profile.stats.map((stat, i) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap] ?? Leaf;
            return (
              <StaggerItem key={i}>
                <div
                  className="flex flex-col items-center text-center rounded-2xl p-5 h-full"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(245,197,24,0.2)" }}
                >
                <div
                  className="w-11 h-11 rounded-full mx-auto mb-3 flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(245,197,24,0.15)" }}
                  aria-hidden="true"
                >
                  <Icon size={20} style={{ color: "#F5C518" }} />
                </div>
                <dt className="sr-only">{stat.label}</dt>
                <dd
                  className="text-3xl sm:text-4xl font-bold mb-1"
                  style={{ color: "#F5C518", fontFamily: "Playfair Display, serif", fontVariantNumeric: "tabular-nums" }}
                  aria-label={`${stat.value} ${stat.label}`}
                >
                  {stat.value}
                </dd>
                <p className="text-xs sm:text-sm font-medium leading-tight mt-auto pt-1" style={{ color: "rgba(200,230,213,0.8)" }}>
                  {stat.label}
                </p>
              </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
