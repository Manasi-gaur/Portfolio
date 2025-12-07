import { ArrowDown } from "lucide-react";
import profilePhoto from "figma:asset/6a281823640b5cc567dd3a24a248672dac57d127.png";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-white text-slate-900 relative overflow-hidden pt-16">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <div className="inline-block px-4 py-2 bg-slate-100 rounded-full mb-6">
              <span className="text-sm">Welcome to my portfolio</span>
            </div>
            
            <h1 className="mb-6">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-700 to-slate-900">Manasi Gaur</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              Frontend Developer & Designer crafting beautiful digital experiences
            </p>
            
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={scrollToProjects}
                className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition-colors"
              >
                View My Work
              </button>
              <a
                href="#contact"
                className="px-8 py-3 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-lg transition-colors"
              >
                Get In Touch
              </a>
            </div>
            
            <button
              onClick={scrollToProjects}
              className="animate-bounce inline-block"
              aria-label="Scroll down"
            >
              <ArrowDown className="w-6 h-6" />
            </button>
          </div>

          {/* Right side - Photo */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              {/* Paint brush strokes decoration */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-slate-900 opacity-10 transform -rotate-12"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-slate-800 opacity-10 transform rotate-12"></div>
              
              {/* Organic blob shape container */}
              <div className="relative overflow-hidden" style={{
                borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
                transform: 'rotate(-5deg)'
              }}>
                {/* Gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 opacity-50"></div>
                
                {/* Photo */}
                <img
                  src={profilePhoto}
                  alt="Manasi Gaur"
                  className="relative w-full h-auto object-cover"
                  style={{
                    aspectRatio: '3/4'
                  }}
                />
                
                {/* Paint texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent"></div>
              </div>
              
              {/* Decorative paint splatters */}
              <div className="absolute top-1/4 -right-8 w-16 h-16 bg-slate-900 opacity-5 rounded-full blur-md"></div>
              <div className="absolute bottom-1/3 -left-6 w-20 h-20 bg-slate-800 opacity-5 rounded-full blur-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}