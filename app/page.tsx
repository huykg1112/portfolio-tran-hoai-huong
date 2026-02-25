import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import StatsBanner from "@/app/components/StatsBanner";
import ExperienceTimeline from "@/app/components/ExperienceTimeline";
import SkillsGrid from "@/app/components/SkillsGrid";
import ProjectsShowcase from "@/app/components/ProjectsShowcase";
import AwardsAndEducation from "@/app/components/AwardsAndEducation";
import FAQSection from "@/app/components/FAQSection";
import ContactForm from "@/app/components/ContactForm";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <StatsBanner />
        <ExperienceTimeline />
        <SkillsGrid />
        <ProjectsShowcase />
        <AwardsAndEducation />
        <FAQSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

