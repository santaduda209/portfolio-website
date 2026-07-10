import { useState } from "react";
import { Mail, Linkedin, MapPin, Send } from "lucide-react";
import { Button } from "../components/Button";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div>
      <section className="py-20 px-8 bg-gradient-to-br from-[#F8F6F3] via-[#D4C4B0]/10 to-[#7D9B84]/10">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl mb-6 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
            Let's Create Something Together
          </h1>
          <p className="text-xl text-[#2D2D2D]/80 max-w-2xl mx-auto leading-relaxed">
            Based in Switzerland, working globally. I'd love to hear about your project and explore how we can collaborate.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl mb-6 text-[#1A2B4A]" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Get in Touch</h2>
              <p className="text-lg text-[#2D2D2D]/80 mb-8 leading-relaxed">
                Whether you have a project in mind, need UX consultation, or just want to connect, I'm always open to discussing new opportunities and design challenges.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#D4C4B0]/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#1A2B4A]" size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-[#1A2B4A] mb-1">Email</h3>
                    <a
                      href="mailto:hello@santaduda.com"
                      className="text-[#B87333] hover:underline"
                    >
                      hello@santaduda.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#D4C4B0]/30 flex items-center justify-center flex-shrink-0">
                    <Linkedin className="text-[#1A2B4A]" size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-[#1A2B4A] mb-1">LinkedIn</h3>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B87333] hover:underline"
                    >
                      linkedin.com/in/santaduda
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#D4C4B0]/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#1A2B4A]" size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-[#1A2B4A] mb-1">Location</h3>
                    <p className="text-[#2D2D2D]/70">Zurich, Switzerland</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-[#7D9B84]/10 to-[#D4C4B0]/10 rounded-xl border border-[#1A2B4A]/10">
                <p className="text-[#2D2D2D]/80 italic leading-relaxed">
                  "Working with clients worldwide, I bring Swiss precision and Latvian creativity to every project. Let's turn your vision into an exceptional user experience."
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-xl border border-[#1A2B4A]/10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-[#1A2B4A]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1A2B4A]/20 bg-[#F8F6F3] focus:outline-none focus:ring-2 focus:ring-[#B87333] transition-all"
                    placeholder="Anna Johnson"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 text-[#1A2B4A]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-[#1A2B4A]/20 bg-[#F8F6F3] focus:outline-none focus:ring-2 focus:ring-[#B87333] transition-all"
                    placeholder="anna@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-[#1A2B4A]">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-[#1A2B4A]/20 bg-[#F8F6F3] focus:outline-none focus:ring-2 focus:ring-[#B87333] transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {isSubmitted ? (
                  <div className="p-4 bg-[#7D9B84]/20 text-[#1A2B4A] rounded-xl text-center">
                    <p>Thank you! I'll get back to you soon.</p>
                  </div>
                ) : (
                  <Button type="submit" variant="primary" className="w-full">
                    <span className="flex items-center justify-center gap-2">
                      Send Message
                      <Send size={18} />
                    </span>
                  </Button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-gradient-to-br from-[#1A2B4A] to-[#2D2D2D] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-6" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Available for Freelance Projects</h2>
          <p className="text-xl text-[#D4C4B0] leading-relaxed max-w-2xl mx-auto mb-8">
            I'm currently accepting select freelance projects for Q2 2026. If you're looking for a dedicated UX/UI designer who values research, empathy, and precision, let's talk.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="px-6 py-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-sm text-[#D4C4B0] mb-1">Typical Response Time</p>
              <p className="text-lg">24-48 hours</p>
            </div>
            <div className="px-6 py-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-sm text-[#D4C4B0] mb-1">Project Duration</p>
              <p className="text-lg">2-6 months</p>
            </div>
            <div className="px-6 py-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <p className="text-sm text-[#D4C4B0] mb-1">Working Hours</p>
              <p className="text-lg">CET Timezone</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
