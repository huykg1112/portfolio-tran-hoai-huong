import { profile } from "@/data/profile";
import { Trophy, GraduationCap, FileCheck } from "lucide-react";

export default function AwardsAndEducation() {
  return (
    <section
      id="thanh-tich"
      aria-labelledby="awards-title"
      className="py-20 lg:py-28"
      style={{ background: "white" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Awards */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "#FEF3C7", color: "#B45309" }}
            >
              Danh hiệu
            </div>
            <h2
              id="awards-title"
              className="text-3xl lg:text-4xl font-bold mb-8"
              style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
            >
              Giải thưởng & <br />
              <span style={{ color: "#2D6A4F" }}>Thành tích</span>
            </h2>

            <ol className="space-y-4" aria-label="Danh sách giải thưởng">
              {profile.awards.map((award, i) => (
                <li
                  key={i}
                  className="flex items-center gap-4 rounded-2xl p-5"
                  style={{ background: "#F8F4E9", border: "1px solid #EDE8D5" }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(245,197,24,0.15)" }}
                    aria-hidden="true"
                  >
                    <Trophy size={20} style={{ color: "#F5C518" }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base" style={{ color: "#1A3C2B" }}>
                      {award.title}
                    </h3>
                    <p className="text-sm mt-0.5" style={{ color: "#8B5E3C" }}>
                      {award.company} · {award.year}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Education + Certs */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "#E8F5EE", color: "#2D6A4F" }}
            >
              Học vấn
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold mb-8"
              style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
            >
              Trình độ & <br />
              <span style={{ color: "#2D6A4F" }}>Chứng chỉ</span>
            </h2>

            {/* Education card */}
            <article
              className="rounded-2xl overflow-hidden mb-6"
              style={{
                border: "2px solid #2D6A4F",
                boxShadow: "0 4px 16px rgba(45,106,79,0.1)",
              }}
            >
              <header
                className="px-6 py-5"
                style={{ background: "linear-gradient(135deg, #2D6A4F, #1A3C2B)" }}
              >
                <div className="flex items-center gap-3">
                  <GraduationCap size={24} style={{ color: "#F5C518" }} aria-hidden="true" />
                  <div>
                    <h3 className="font-bold text-white text-lg">{profile.education.school}</h3>
                    <p className="text-sm" style={{ color: "rgba(200,230,213,0.8)" }}>
                      {profile.education.major} · {profile.education.period}
                    </p>
                  </div>
                </div>
              </header>
              <div className="px-6 py-5">
                <ul className="space-y-2">
                  {profile.education.activities.map((act, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#4A5568" }}>
                      <span style={{ color: "#2D6A4F" }} aria-hidden="true">◆</span>
                      {act}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Certificates */}
            <div>
              <h3 className="font-semibold text-base mb-4" style={{ color: "#8B5E3C" }}>
                Chứng chỉ
              </h3>
              <div className="space-y-3">
                {profile.certificates.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 rounded-xl p-4"
                    style={{ background: "#F8F4E9", border: "1px solid #EDE8D5" }}
                  >
                    <FileCheck size={18} style={{ color: "#2D6A4F" }} aria-hidden="true" />
                    <div>
                      <p className="font-medium text-sm" style={{ color: "#1A3C2B" }}>{cert.name}</p>
                      <p className="text-xs" style={{ color: "#8B5E3C" }}>{cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="mt-6">
              <h3 className="font-semibold text-base mb-3" style={{ color: "#8B5E3C" }}>
                Sở thích
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-sm px-3 py-1.5 rounded-full"
                    style={{ background: "#E8F5EE", color: "#2D6A4F" }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
