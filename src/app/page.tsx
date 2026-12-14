import HeroSection from "@/components/homeSections/Hero";
import AboutSection from "@/components/homeSections/About";
import SkillsSection from "@/components/homeSections/Skills";
import ExperienceSection from "@/components/homeSections/Experience";
import FooterSection from "@/components/homeSections/Footer";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <FooterSection />
    </div>
  );
}
