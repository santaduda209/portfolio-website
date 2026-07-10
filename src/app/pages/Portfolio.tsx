import { ProjectCard } from "../components/ProjectCard";
import { useState } from "react";
import imgWeatherApp from "../../imports/UxUiDesignerPortfolioWebsite-6/0562e6e9beac7a649c16887571785aeed5a4ec6b.png";
import imgWellnessApp from "../../imports/UxUiDesignerPortfolioWebsite-6/39da0ee9d1100022e3eb7dabc0d077736a8aa2a1.png";
import imgBalticSea from "../../imports/UxUiDesignerPortfolioWebsite-6/bb212af779f89fd87fb652e055aa0fae16b47ecd.png";
import imgEquestrianPlatform from "../../imports/UxUiDesignerPortfolioWebsite-6/c31abf5c6bdf4696268d48a64ffbc29bc59489b9.png";
import imgShowjumping from "../../imports/UxUiDesignerPortfolioWebsite-6/3fee1b00e9ec86e4bf26bbd12cb9ed9f7ca26021.png";
import imgBankingApp from "../../imports/UxUiDesignerPortfolioWebsite-6/7fc461fc8a79d27655789dc2eeaa5801559b1aa9.png";
import imgECommerce from "../../imports/UxUiDesignerPortfolioWebsite-6/89b140355a950d3be735b397f09637507a1620a0.png";
import imgFitnessTracker from "../../imports/UxUiDesignerPortfolioWebsite-6/424832ab422170b8acffe6a9d27b64a03e08962c.png";
import imgTravelBooking from "../../imports/UxUiDesignerPortfolioWebsite-6/4361d7f3b331b933bde22a7c2ea77632968e8f1e.png";

const allProjects = [
  {
    id: "weather-app",
    title: "Weather App",
    description: "Discover a reliable and user-friendly weather app.",
    image: imgWeatherApp,
    tags: ["Mobile App", "UX Research", "UI Design"],
    category: "mobile",
  },
  {
    id: "wellness-app",
    title: "Wellness & Meditation App",
    description: "A mindful approach to daily wellness with guided meditations and mood tracking.",
    image: imgWellnessApp,
    tags: ["Mobile App", "UX Research", "UI Design"],
    category: "mobile",
  },
  {
    id: "baltic-sea",
    title: "The Baltic Sea project",
    description: "Discover the wonders of the Baltic Sea.",
    image: imgBalticSea,
    tags: ["Web App", "Tourist guide", "Video"],
    category: "web",
  },
  {
    id: "equestrian-platform",
    title: "Equestrian Training Platform",
    description: "Connecting riders and trainers with scheduling, progress tracking, and video analysis.",
    image: imgEquestrianPlatform,
    tags: ["Web App", "Dashboard", "Video"],
    category: "web",
  },
  {
    id: "showjumping",
    title: "Showjumping Project",
    description: "Dive into the exciting world of showjumping with a website.",
    image: imgShowjumping,
    tags: ["Web App", "Dark/light theme", "Accessibility"],
    category: "web",
  },
  {
    id: "banking-redesign",
    title: "Banking App Redesign",
    description: "Simplifying financial management with clear navigation and accessible features.",
    image: imgBankingApp,
    tags: ["Mobile App", "Finance", "Accessibility"],
    category: "mobile",
  },
  {
    id: "e-commerce-platform",
    title: "E-Commerce Platform",
    description: "Modern shopping experience with personalized recommendations and seamless checkout.",
    image: imgECommerce,
    tags: ["Web App", "E-Commerce", "UX"],
    category: "web",
  },
  {
    id: "fitness-tracker",
    title: "Fitness Tracker",
    description: "Track workouts, nutrition, and progress with data visualization and social features.",
    image: imgFitnessTracker,
    tags: ["Mobile App", "Health", "Analytics"],
    category: "mobile",
  },
  {
    id: "travel-booking",
    title: "Travel Booking System",
    description: "Streamlined booking experience with interactive maps and personalized travel itineraries.",
    image: imgTravelBooking,
    tags: ["Web App", "Travel", "Booking"],
    category: "web",
  },
];

const categories = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Web Apps" },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects = activeCategory === "all"
    ? allProjects
    : allProjects.filter(project => project.category === activeCategory);

  return (
    <div>
      <section className="py-20 px-8 bg-gradient-to-br from-[#F8F6F3] via-[#D4C4B0]/10 to-[#7D9B84]/10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl mb-6 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Portfolio</h1>
          <p className="text-xl text-[#2D2D2D]/80 max-w-2xl mx-auto leading-relaxed">
            Explore a collection of projects that blend user research, thoughtful design, and innovative solutions
          </p>
        </div>
      </section>

      <section className="py-16 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeCategory === category.id
                    ? "bg-[#1A2B4A] text-[#F8F6F3] shadow-lg scale-105"
                    : "bg-[#D4C4B0]/30 text-[#1A2B4A] hover:bg-[#D4C4B0]/50"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-[#2D2D2D]/70">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
