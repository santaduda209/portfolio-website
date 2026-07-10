import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export function ProjectCard({ id, title, description, image, tags }: ProjectCardProps) {
  return (
    <Link
      to={`/portfolio/${id}`}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#D4C4B0]/20">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl mb-3 text-[#1A2B4A] leading-tight" style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}>
          {title}
        </h3>
        <p className="text-[#2D2D2D]/70 mb-4 line-clamp-2 leading-relaxed">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-[#D4C4B0]/30 text-[#1A2B4A] text-sm rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[#B87333] group-hover:gap-3 transition-all mt-auto">
          <span className="text-sm font-medium">View case study</span>
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
