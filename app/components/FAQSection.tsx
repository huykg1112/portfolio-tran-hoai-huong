"use client";

import { profile } from "@/data/profile";
import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="py-20 lg:py-28"
      style={{ background: "#F8F4E9" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: "#E8F5EE", color: "#2D6A4F" }}
          >
            <HelpCircle size={14} aria-hidden="true" />
            FAQ
          </div>
          <h2
            id="faq-title"
            className="text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "#1A3C2B", fontFamily: "Playfair Display, serif" }}
          >
            Câu hỏi thường gặp
          </h2>
          <p style={{ color: "#8B5E3C" }}>
            Thông tin chi tiết cho nhà tuyển dụng và đối tác
          </p>
        </div>

        {/* FAQ items */}
        <dl className="space-y-3">
          {profile.faq.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-shadow"
              style={{
                background: "white",
                border: open === i ? "2px solid #2D6A4F" : "1px solid #EDE8D5",
                boxShadow: open === i ? "0 4px 16px rgba(45,106,79,0.1)" : "none",
              }}
            >
              <dt>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold min-h-[56px]"
                  style={{ color: "#1A3C2B" }}
                  aria-expanded={open === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="text-base">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className="flex-shrink-0 transition-transform duration-200"
                    style={{
                      color: "#2D6A4F",
                      transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                    aria-hidden="true"
                  />
                </button>
              </dt>
              <dd
                id={`faq-answer-${i}`}
                hidden={open !== i}
                className="px-6 pb-5 text-sm leading-relaxed"
                style={{ color: "#4A5568" }}
              >
                {item.a}
              </dd>
            </div>
          ))}
        </dl>

        {/* GEO note */}
        <p className="text-xs text-center mt-8" style={{ color: "#C4956A" }}>
          Thông tin này được tổng hợp và xác thực từ hồ sơ năng lực cá nhân của Trần Hoài Hưởng
          — NCO Bảo vệ thực vật, Công ty TNHH ADC, ĐBSCL.
        </p>
      </div>
    </section>
  );
}
