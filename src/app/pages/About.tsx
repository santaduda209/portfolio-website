import { Heart, Target, Users, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import imgPortrait from "../../imports/UxUiDesignerPortfolioWebsite-4/6f3f083f733e4d5e4afc206629808f3174c09a97.png";
import imgShowjumping from "../../imports/UxUiDesignerPortfolioWebsite-4/ac7e3eab0f3476ef0292230c8b1378e96c602dbd.png";

const values = [
  {
    icon: Target,
    title: "Clarity",
    description: "Every design decision should serve a clear purpose and guide users effortlessly toward their goals.",
  },
  {
    icon: Heart,
    title: "Empathy",
    description: "Understanding user needs, pain points, and emotions is the foundation of meaningful design.",
  },
  {
    icon: Users,
    title: "Accessibility",
    description: "Digital experiences should be inclusive and usable by everyone, regardless of ability.",
  },
  {
    icon: Sparkles,
    title: "Problem-Solving",
    description: "Design is not just about aesthetics—it's about finding elegant solutions to complex challenges.",
  },
];

const timeline = [
  {
    year: "2012",
    title: "AP Degree in Design, Technology and Business",
    description: "VIA University College TEKO Design Business, Denmark",
  },
  {
    year: "2023",
    title: "Discover Tech",
    description: "Riga TechGirls, Latvia",
  },
  {
    year: "2024",
    title: "SheCodes Plus",
    description: "Web Development",
  },
  {
    year: "2024",
    title: "SheCodes Responsive",
    description: "Web Development",
  },
  {
    year: "2026",
    title: "Freelance Designer",
    description: "Working with international clients",
  },
];

export function About() {
  return (
    <div>
      <section className="relative py-20 px-8 bg-gradient-to-br from-[#F8F6F3] via-[#D4C4B0]/10 to-[#7D9B84]/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="mb-8">
                <span className="text-5xl leading-[48px] text-[#B87333]/55" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>"</span>
              </div>
              <h1 className="text-4xl md:text-[40px] leading-[30px] mb-4 text-[#1A2B4A]/91" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
                Where luxury craft meets
                <br />
                digital precision.
              </h1>
              <div className="w-14 h-[3px] bg-[#B87333]/60 rounded-sm mb-6"></div>

              <div className="space-y-6 text-base text-[#1A2B4A]/68 leading-[24px]">
                <p>
                  Hello. I grew up in Jelgava, Latvia, drawing interiors and dreaming in colour. I studied design in Denmark, then followed my instincts to Zurich, where I spent a decade in luxury retail, from La Perla to Tasoni, curating spaces and stories for some of the world's most discerning clients.
                </p>
                <p>
                  That world taught me something simple: good design is always about people. I carried that with me when I moved into UX.
                </p>
                <p>
                  Outside the screen, I train with my two horses for showjumping. That daily practice of patience, repetition and trust has shaped how I work more than I ever expected.
                </p>
              </div>
              <div className="mt-10">
                <Button variant="primary" to="/portfolio">Explore My Work</Button>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src={imgPortrait}
                    alt="Santa Duda - Designer portrait"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-[#B87333]/20 rounded-2xl -z-10" />
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#7D9B84]/20 rounded-2xl -z-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>My Design Values</h2>
            <p className="text-lg text-[#2D2D2D]/70 max-w-2xl mx-auto">
              These principles guide every project I work on
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#F8F6F3] to-white p-8 rounded-xl border border-[#1A2B4A]/10 hover:border-[#B87333]/30 transition-all duration-300"
                >
                  <div className="w-14 h-14 mb-4 bg-[#D4C4B0]/30 rounded-xl flex items-center justify-center">
                    <Icon size={28} className="text-[#1A2B4A]" strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl mb-3 text-[#1A2B4A] leading-[32px]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>{value.title}</h3>
                  <p className="text-[#2D2D2D]/80 leading-[26px]">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-b from-[#F8F6F3] to-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>My Journey</h2>
            <p className="text-lg text-[#2D2D2D]/70">
              Education and professional milestones
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#1A2B4A] via-[#B87333] to-[#7D9B84]" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-20">
                  <div className="absolute left-0 w-16 h-16 bg-white border-4 border-[#B87333] rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                      {item.year}
                    </span>
                  </div>
                  <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow border border-[#1A2B4A]/10">
                    <h3 className="text-xl mb-2 text-[#1A2B4A] leading-[28px]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>{item.title}</h3>
                    <p className="text-[#2D2D2D]/70 leading-[24px]">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-br from-[#1A2B4A] to-[#2D2D2D] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <ImageWithFallback
              src={imgShowjumping}
              alt="Showjumping competition"
              className="w-full max-w-2xl mx-auto rounded-2xl shadow-2xl"
            />
          </div>
          <h2 className="text-5xl mb-6 leading-[48px]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Beyond the Screen</h2>
          <p className="text-xl text-[#D4C4B0] leading-[32.5px] max-w-2xl mx-auto">
            When I am not designing, you will find me at the stables with my two horses. We compete in showjumping, and that relationship of trust, focus and patience reminds me every day why those same qualities matter just as much at a desk as they do in the saddle.
          </p>
        </div>
      </section>
    </div>
  );
}
