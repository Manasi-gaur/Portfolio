import { ExternalLink, Github } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with real-time inventory management and payment integration.",
      image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NjQ5NjU5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["React", "Node.js", "PostgreSQL"],
      github: "#",
      demo: "#"
    },
    {
      title: "Design System",
      description: "A comprehensive component library and design system for enterprise applications.",
      image: "https://images.unsplash.com/photo-1764593284741-e99a939c356e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGRlc2lnbiUyMHByb2plY3R8ZW58MXx8fHwxNzY0OTkwMzMzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["TypeScript", "Tailwind CSS", "Storybook"],
      github: "#",
      demo: "#"
    },
    {
      title: "AI Analytics Dashboard",
      description: "Real-time analytics platform with AI-powered insights and predictive modeling.",
      image: "https://images.unsplash.com/photo-1508361727343-ca787442dcd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2NDkyODkzMXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Next.js", "Python", "TensorFlow"],
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4">Featured Projects</h2>
            <p className="text-lg text-slate-600">
              Here are some of my recent works
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center gap-4 pb-4">
                    <a
                      href={project.github}
                      className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                      aria-label="View GitHub repository"
                    >
                      <Github className="w-5 h-5 text-slate-900" />
                    </a>
                    <a
                      href={project.demo}
                      className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink className="w-5 h-5 text-slate-900" />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="mb-2">{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}