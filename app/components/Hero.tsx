"use client";

import React from "react";
import { profile } from "@/data/profile";
import { MapPin, Phone, Mail, ChevronDown, Sprout } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const fadeUpReduced = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const itemVariant = shouldReduceMotion ? fadeUpReduced : fadeUp;
  return (
    <section
      id="trang-chu"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Giới thiệu"
      style={{
        background: "linear-gradient(135deg, #1A3C2B 0%, #2D6A4F 55%, #245540 100%)",
      }}
    >
      {/* Rice field pattern */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23F5C518' fill-opacity='1'%3E%3Cpath d='M30 5 Q32 12 30 20 Q28 12 30 5z'/%3E%3Cpath d='M15 15 Q22 17 28 15 Q22 13 15 15z'/%3E%3Cpath d='M45 15 Q38 17 32 15 Q38 13 45 15z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Breathing golden orb */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(245,197,24,0.07) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          x: "-50%",
          y: "-50%",
        }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
      />

      {/* Top accent bar — draws in from left */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ background: "linear-gradient(90deg, #F5C518, #8B5E3C, #F5C518)", transformOrigin: "left" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        aria-hidden="true"
      />

      {/* Main content with stagger */}
      <motion.div
        className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-32 sm:pt-28 sm:pb-20 lg:py-0"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariant}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{ background: "rgba(245,197,24,0.15)", color: "#F5C518", border: "1px solid rgba(245,197,24,0.3)" }}
        >
          <Sprout size={16} aria-hidden="true" />
          <span>10+ năm kinh nghiệm · BVTV · ĐBSCL</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariant}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-3"
          style={{ fontFamily: "Playfair Display, serif", textWrap: "balance" } as React.CSSProperties}
        >
          {profile.name}
        </motion.h1>

        {/* Title */}
        <motion.p variants={itemVariant} className="text-lg sm:text-2xl font-medium mb-2 px-2" style={{ color: "#F5C518", textWrap: "balance" } as React.CSSProperties}>
          {profile.title}
        </motion.p>
        <motion.p variants={itemVariant} className="text-sm sm:text-lg mb-6 px-4" style={{ color: "rgba(200,230,213,0.9)", textWrap: "balance" } as React.CSSProperties}>
          Khu vực: {profile.region}
        </motion.p>

        {/* Contact chips */}
        <motion.div variants={itemVariant} className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-3 mb-8">
          <a
            href={`tel:${profile.phone}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium min-h-[44px] w-full sm:w-auto justify-center"
            style={{ background: "rgba(255,255,255,0.1)", color: "white", backdropFilter: "blur(8px)", touchAction: "manipulation" }}
            aria-label={`Gọi điện: ${profile.phone}`}
          >
            <Phone size={15} aria-hidden="true" /> {profile.phone}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium min-h-[44px] w-full sm:w-auto justify-center"
            style={{ background: "rgba(255,255,255,0.1)", color: "white", backdropFilter: "blur(8px)", touchAction: "manipulation" }}
            aria-label={`Email: ${profile.email}`}
          >
            <Mail size={15} aria-hidden="true" /> {profile.email}
          </a>
          <span
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium w-full sm:w-auto justify-center"
            style={{ background: "rgba(255,255,255,0.1)", color: "rgba(200,230,213,0.9)" }}
          >
            <MapPin size={15} aria-hidden="true" /> {profile.location}
          </span>
        </motion.div>

        {/* CTA */}
        <motion.div variants={itemVariant} className="flex flex-wrap justify-center gap-3">
          <motion.a
            href="#kinh-nghiem"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-base min-h-[48px]"
            style={{ background: "#F5C518", color: "#1A3C2B", touchAction: "manipulation" }}
            whileHover={shouldReduceMotion ? {} : { scale: 1.06 }}
            whileTap={{ scale: 0.97 }}
          >
            Xem kinh nghiệm
          </motion.a>
          <motion.a
            href="#lien-he"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-base min-h-[48px]"
            style={{ border: "2px solid rgba(255,255,255,0.5)", color: "white", touchAction: "manipulation" }}
            whileHover={shouldReduceMotion ? {} : { scale: 1.06, borderColor: "rgba(255,255,255,0.85)" }}
            whileTap={{ scale: 0.97 }}
          >
            Liên hệ ngay
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#gioi-thieu"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-sm min-h-[44px] min-w-[44px] justify-center"
        style={{ color: "rgba(200,230,213,0.7)" }}
        aria-label="Cuộn xuống để xem thêm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        <span className="text-xs">Cuộn xuống</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.a>
    </section>
  );
}
