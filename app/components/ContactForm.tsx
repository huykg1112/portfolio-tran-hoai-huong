"use client";

import { profile } from "@/data/profile";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Vui lòng nhập tên (ít nhất 2 ký tự)"),
  email: z.string().email("Email không hợp lệ"),
  company: z.string().optional(),
  message: z.string().min(10, "Nội dung ít nhất 10 ký tự"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setApiError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setApiError(json.error ?? "Có lỗi xảy ra. Vui lòng thử lại.");
        return;
      }
      setSubmitted(true);
      reset();
    } catch {
      setApiError("Không thể kết nối. Vui lòng kiểm tra mạng và thử lại.");
    }
  };

  return (
    <section
      id="lien-he"
      aria-labelledby="contact-title"
      className="py-20 lg:py-28"
      style={{ background: "linear-gradient(135deg, #1A3C2B 0%, #2D6A4F 100%)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left */}
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-4"
              style={{ background: "rgba(245,197,24,0.15)", color: "#F5C518" }}
            >
              Liên hệ
            </div>
            <h2
              id="contact-title"
              className="text-4xl lg:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Kết nối <br />
              <span style={{ color: "#F5C518" }}>với tôi</span>
            </h2>
            <p className="text-lg mb-10" style={{ color: "rgba(200,230,213,0.8)" }}>
              Sẵn sàng trao đổi về cơ hội hợp tác, dự án khảo nghiệm hoặc tư vấn kỹ thuật BVTV.
            </p>

            <address className="not-italic space-y-5">
              {[
                { icon: Phone, label: "Điện thoại", value: profile.phone, href: `tel:${profile.phone}` },
                { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
                { icon: MapPin, label: "Địa chỉ", value: profile.location, href: undefined },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(245,197,24,0.15)" }}
                    aria-hidden="true"
                  >
                    <Icon size={18} style={{ color: "#F5C518" }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium mb-0.5" style={{ color: "rgba(200,230,213,0.6)" }}>
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-white font-semibold hover:text-accent-100 transition-colors"
                        style={{ color: "white" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-white font-semibold">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </address>
          </div>

          {/* Right — form */}
          <div
            className="rounded-3xl p-6 lg:p-8"
            style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center" role="status" aria-live="polite">
                <CheckCircle size={56} style={{ color: "#F5C518" }} className="mb-4" aria-hidden="true" />
                <h3 className="text-xl font-bold text-white mb-2">Gửi thành công!</h3>
                <p style={{ color: "rgba(200,230,213,0.8)" }}>
                  Tôi sẽ liên hệ lại với bạn sớm nhất có thể.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2 rounded-full text-sm font-medium min-h-[44px]"
                  style={{ background: "rgba(245,197,24,0.2)", color: "#F5C518" }}
                >
                  Gửi tin nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Form liên hệ">
                <h3 className="text-xl font-bold text-white mb-6">Gửi tin nhắn</h3>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5" style={{ color: "rgba(200,230,213,0.9)" }}>
                      Họ và tên <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      {...register("name")}
                      className="w-full px-4 py-3 rounded-xl text-white placeholder-opacity-50 focus:outline-none focus:ring-2 transition min-h-[44px]"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: errors.name ? "1px solid #FCA5A5" : "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                      }}
                      placeholder="Nguyễn Văn A"
                      aria-required="true"
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-xs" style={{ color: "#FCA5A5" }} role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5" style={{ color: "rgba(200,230,213,0.9)" }}>
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      {...register("email")}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition min-h-[44px]"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: errors.email ? "1px solid #FCA5A5" : "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                      }}
                      placeholder="example@email.com"
                      aria-required="true"
                      aria-describedby={errors.email ? "email-error" : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs" style={{ color: "#FCA5A5" }} role="alert">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium mb-1.5" style={{ color: "rgba(200,230,213,0.9)" }}>
                      Công ty / Tổ chức
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      autoComplete="organization"
                      {...register("company")}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition min-h-[44px]"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                      }}
                      placeholder="Tên công ty (tuỳ chọn)"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5" style={{ color: "rgba(200,230,213,0.9)" }}>
                      Nội dung <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      {...register("message")}
                      className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition resize-none"
                      style={{
                        background: "rgba(255,255,255,0.1)",
                        border: errors.message ? "1px solid #FCA5A5" : "1px solid rgba(255,255,255,0.2)",
                        color: "white",
                      }}
                      placeholder="Xin chào, tôi muốn trao đổi về..."
                      aria-required="true"
                      aria-describedby={errors.message ? "message-error" : undefined}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-xs" style={{ color: "#FCA5A5" }} role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* API error message */}
                  {apiError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm"
                      style={{
                        background: "rgba(252,165,165,0.15)",
                        border: "1px solid rgba(252,165,165,0.4)",
                        color: "#FCA5A5",
                      }}
                    >
                      <span aria-hidden="true">⚠️</span>
                      {apiError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 min-h-[48px]"
                    style={{ background: "#F5C518", color: "#1A3C2B" }}
                    aria-label={isSubmitting ? "Đang gửi..." : "Gửi tin nhắn"}
                  >
                    <Send size={16} aria-hidden="true" />
                    {isSubmitting ? "Đang gửi..." : "Gửi tin nhắn"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
