import { Code2, Palette, Zap } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and efficient code is my passion"
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Blending aesthetics with functionality to create memorable experiences"
    },
    {
      icon: Zap,
      title: "Fast Performance",
      description: "Optimizing every pixel and byte for the best user experience"
    }
  ];

  return (
    <section className="py-20 bg-slate-50" id="about">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4">About Me</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              I'm a passionate developer with 2+ years of experience creating web applications
              that users love. I specialize in React, TypeScript, and modern web technologies.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white hover:shadow-lg transition-shadow border border-slate-200"
              >
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}