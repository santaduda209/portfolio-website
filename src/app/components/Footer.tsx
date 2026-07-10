import { Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1A2B4A] text-[#F8F6F3] py-12">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="text-center md:text-left">
            <p className="text-lg leading-7" style={{ fontFamily: "'DM Sans', sans-serif" }}>Santa Duda</p>
            <p className="text-sm text-[#D4C4B0] mt-1 leading-5">UX/UI Designer based in Switzerland</p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-[#B87333] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:hello@annadesigner.com"
              className="p-2 hover:text-[#B87333] transition-colors"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-[#B87333] transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-[#F8F6F3]/10 text-center text-sm text-[#D4C4B0] leading-5">
          <p>© 2026 Santa Duda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
