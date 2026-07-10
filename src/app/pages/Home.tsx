import { Button } from "../components/Button";
import { ProjectCard } from "../components/ProjectCard";
import { Search, Pen, Palette, Layers } from "lucide-react";
import svgPaths from "../../imports/UxUiDesignerPortfolioWebsite-5/svg-8es10k2vi5";
import imgWellnessApp from "../../imports/UxUiDesignerPortfolioWebsite-6/0562e6e9beac7a649c16887571785aeed5a4ec6b.png";
import imgEquestrianPlatform from "../../imports/UxUiDesignerPortfolioWebsite-6/bb212af779f89fd87fb652e055aa0fae16b47ecd.png";
import imgBankingApp from "../../imports/UxUiDesignerPortfolioWebsite-6/3fee1b00e9ec86e4bf26bbd12cb9ed9f7ca26021.png";

const featuredProjects = [
  {
    id: "wellness-app",
    title: "Weather App",
    description: "Discover a reliable and user-friendly weather app.",
    image: imgWellnessApp,
    tags: ["Mobile App", "UX Research", "UI Design"],
  },
  {
    id: "equestrian-platform",
    title: "The Baltic Sea project",
    description: "Discover the wonders of the Baltic Sea.",
    image: imgEquestrianPlatform,
    tags: ["Web App", "Tourist guide", "Video"],
  },
  {
    id: "banking-redesign",
    title: "Showjumping Project",
    description: "Dive into the exciting world of showjumping with a website.",
    image: imgBankingApp,
    tags: ["Web App", "Dark/light theme", "Accessibility"],
  },
];

const skills = [
  {
    icon: Search,
    title: "UX Research",
    description: "User interviews, personas, journey mapping",
  },
  {
    icon: Pen,
    title: "Wireframing",
    description: "Low to high-fidelity prototypes",
  },
  {
    icon: Palette,
    title: "UI Design",
    description: "Visual design, design systems, branding",
  },
  {
    icon: Layers,
    title: "Prototyping",
    description: "Interactive prototypes in Figma",
  },
];

export function Home() {
  return (
    <div>
      <section className="relative min-h-[656px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8F6F3] via-[#D4C4B0]/10 to-[#7D9B84]/10">
        <div className="absolute inset-0 opacity-10">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 984.293 466.514">
            <path d={svgPaths.p26898a80} fill="#1A2B4A" opacity="0.1" />
          </svg>
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 984.293 328.098">
            <path d={svgPaths.p251e9400} fill="#B87333" opacity="0.05" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto px-8 text-center py-20">
          <h1 className="text-6xl md:text-7xl lg:text-[72px] leading-tight mb-8 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
            Crafting intuitive
            <br />
            <span className="text-[#B87333]">digital experiences</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#2D2D2D]/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            A UX/UI designer who believes beautiful interfaces and meaningful experiences are never opposites.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" to="/portfolio">View My Work</Button>
            <Button variant="secondary" to="/contact">Contact Me</Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
              Featured Projects
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              A selection of recent work showcasing user-centered design solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          <div className="flex justify-center">
            <Button variant="accent" to="/portfolio">See All Projects</Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-b from-[#F8F6F3] via-[#FAFAF9] to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl mb-4 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
              Skills & Expertise
            </h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              A holistic approach to UX/UI design, from research to final implementation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-[#D4C4B0]/30 rounded-full flex items-center justify-center">
                    <Icon size={32} className="text-[#1A2B4A]" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl mb-3 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                    {skill.title}
                  </h3>
                  <p className="text-[#2D2D2D]/70 leading-relaxed">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
