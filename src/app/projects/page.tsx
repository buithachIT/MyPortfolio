import type { Metadata } from "next";
import Projects from "@/components/project/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Featured projects by Bùi Công Thạch",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Projects />
    </div>
  );
}
