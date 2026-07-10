import { useParams, Link } from "react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "../components/Button";

const caseStudies = {
  "wellness-app": {
    title: "Wellness & Meditation App",
    overview: "A mobile application designed to help users build sustainable wellness habits through guided meditations, mood tracking, and personalized insights.",
    role: "Lead UX/UI Designer",
    duration: "3 months",
    tools: ["Figma", "Miro", "Maze", "Principle"],
    heroImage: "https://images.unsplash.com/photo-1627542557169-5ed71c66ed85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    challenge: "Users struggle to maintain consistent wellness practices due to overwhelming options, lack of personalization, and difficulty tracking progress over time.",
    solution: "Created a calming, intuitive interface that adapts to user preferences, offers bite-sized guided sessions, and visualizes progress in meaningful ways.",
    research: [
      "Conducted 15 user interviews with individuals practicing meditation",
      "Created 3 user personas representing different experience levels",
      "Analyzed 8 competing wellness apps to identify gaps",
      "Mapped user journeys for onboarding, daily practice, and progress review",
    ],
    wireframes: "https://images.unsplash.com/photo-1604074131228-9d48b811bd80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    finalUI: "https://images.unsplash.com/photo-1695048132783-4b9f77bde5be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    learnings: [
      "Personalization drives engagement: Users were 3x more likely to return when content adapted to their goals",
      "Less is more: Simplified navigation increased session completion by 40%",
      "Visual feedback matters: Progress visualization became the most-used feature",
    ],
  },
  "equestrian-platform": {
    title: "Equestrian Training Platform",
    overview: "A web platform connecting equestrian trainers and riders, featuring scheduling, progress tracking, and video analysis tools for remote training.",
    role: "UX/UI Designer & Researcher",
    duration: "4 months",
    tools: ["Figma", "FigJam", "UserTesting", "After Effects"],
    heroImage: "https://images.unsplash.com/photo-1695133994223-02698c56f100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    challenge: "Equestrian training traditionally requires in-person sessions. Riders and trainers needed a way to collaborate remotely while maintaining the quality of feedback.",
    solution: "Designed a platform that combines scheduling, video upload with frame-by-frame annotation, and structured feedback loops tailored to equestrian terminology.",
    research: [
      "Interviewed 12 trainers and 20 riders across Europe",
      "Observed 5 in-person training sessions to understand workflows",
      "Tested prototypes with 8 users in remote training scenarios",
      "Gathered feedback on video annotation features from professional coaches",
    ],
    wireframes: "https://images.unsplash.com/photo-1512934772407-b292436089ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    finalUI: "https://images.unsplash.com/photo-1613085411234-9c83af5562d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    learnings: [
      "Domain expertise is essential: Understanding equestrian terms and training methods built trust with users",
      "Asynchronous communication works: Trainers appreciated the ability to provide detailed feedback on their own schedule",
      "Video quality is critical: Invested in compression optimization to maintain clarity of rider form",
    ],
  },
  "banking-redesign": {
    title: "Banking App Redesign",
    overview: "A complete redesign of a mobile banking application focused on improving accessibility, simplifying navigation, and enhancing trust through clear visual hierarchy.",
    role: "Senior UX/UI Designer",
    duration: "5 months",
    tools: ["Figma", "Optimal Workshop", "Dovetail", "Sketch"],
    heroImage: "https://images.unsplash.com/photo-1695048132783-4b9f77bde5be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    challenge: "The existing app had poor accessibility scores, confusing navigation, and users reported low trust due to unclear transaction flows and visual clutter.",
    solution: "Rebuilt the information architecture, introduced WCAG AAA-compliant color contrast, and designed transparent transaction flows with clear visual feedback.",
    research: [
      "Conducted accessibility audits using WAVE and axe DevTools",
      "Ran card sorting sessions with 30 participants to restructure navigation",
      "Performed usability testing with users of varying abilities",
      "Analyzed customer support tickets to identify pain points",
    ],
    wireframes: "https://images.unsplash.com/photo-1623824204241-f851d3bcfaf5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    finalUI: "https://images.unsplash.com/photo-1604074131228-9d48b811bd80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    learnings: [
      "Accessibility benefits everyone: Clear labels and high contrast improved usability across all user groups",
      "Trust is designed: Transparent feedback at each step reduced anxiety around transactions",
      "Simplification requires courage: Removing features initially met resistance, but testing proved users preferred clarity",
    ],
  },
};

export function CaseStudy() {
  const { id } = useParams();
  const caseStudy = id ? caseStudies[id as keyof typeof caseStudies] : null;

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl mb-4 text-[#1A2B4A]">Case Study Not Found</h1>
          <Button variant="primary" to="/portfolio">Back to Portfolio</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6F3]">
      <section className="relative py-12 px-6 lg:px-8 bg-white border-b border-[#1A2B4A]/10">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-[#1A2B4A] hover:text-[#B87333] transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back to Portfolio</span>
          </Link>

          <h1 className="text-4xl md:text-6xl mb-6 text-[#1A2B4A]">{caseStudy.title}</h1>
          <p className="text-xl text-[#2D2D2D]/80 leading-relaxed">{caseStudy.overview}</p>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <img
            src={caseStudy.heroImage}
            alt={caseStudy.title}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-[#B87333] mb-2">Role</h3>
              <p className="text-lg text-[#1A2B4A]">{caseStudy.role}</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-[#B87333] mb-2">Duration</h3>
              <p className="text-lg text-[#1A2B4A]">{caseStudy.duration}</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-[#B87333] mb-2">Tools</h3>
              <p className="text-lg text-[#1A2B4A]">{caseStudy.tools.join(", ")}</p>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-3xl mb-4 text-[#1A2B4A]">The Challenge</h2>
              <p className="text-lg text-[#2D2D2D]/80 leading-relaxed">{caseStudy.challenge}</p>
            </div>

            <div>
              <h2 className="text-3xl mb-4 text-[#1A2B4A]">The Solution</h2>
              <p className="text-lg text-[#2D2D2D]/80 leading-relaxed">{caseStudy.solution}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl mb-8 text-[#1A2B4A]">Research & Insights</h2>
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <ul className="space-y-4">
              {caseStudy.research.map((item, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#B87333] text-white flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  <span className="text-lg text-[#2D2D2D]/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl mb-8 text-[#1A2B4A]">Wireframes & Iterations</h2>
          <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
            <img
              src={caseStudy.wireframes}
              alt="Wireframes"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl mb-8 text-[#1A2B4A]">Final UI Design</h2>
          <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
            <img
              src={caseStudy.finalUI}
              alt="Final UI"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl mb-8 text-[#1A2B4A]">Key Learnings</h2>
          <div className="space-y-6">
            {caseStudy.learnings.map((learning, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-r from-[#F8F6F3] to-[#D4C4B0]/10 rounded-xl border border-[#1A2B4A]/10"
              >
                <p className="text-lg text-[#2D2D2D]/90 leading-relaxed">{learning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gradient-to-br from-[#1A2B4A] to-[#2D2D2D] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Interested in working together?</h2>
          <p className="text-xl text-[#D4C4B0] mb-8">Let's create something meaningful</p>
          <Button variant="secondary" to="/contact">Get in Touch</Button>
        </div>
      </section>
    </div>
  );
}
