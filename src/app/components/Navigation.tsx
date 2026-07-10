import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#F8F6F3]/95 backdrop-blur-sm border-b border-[#1A2B4A]/10">
      <div className="max-w-6xl mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#1A2B4A] flex items-center justify-center group-hover:bg-[#B87333] transition-colors">
              <span className="text-[#F8F6F3] text-base" style={{ fontFamily: "'Libre Baskerville', serif", fontWeight: 700 }}>S</span>
            </div>
            <span className="text-base text-[#1A2B4A] hidden sm:block" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>Santa Duda</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-2 text-base transition-colors ${
                  isActive(link.path)
                    ? "text-[#1A2B4A] font-normal"
                    : "text-[#2D2D2D]/70 hover:text-[#1A2B4A]"
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#B87333] rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#1A2B4A] hover:text-[#B87333] transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-6">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`py-2 px-4 rounded-lg transition-colors ${
                    isActive(link.path)
                      ? "bg-[#1A2B4A] text-[#F8F6F3]"
                      : "text-[#2D2D2D]/70 hover:bg-[#D4C4B0]/30"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
