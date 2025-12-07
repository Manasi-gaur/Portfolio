export function Skills() {
  const skills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 88 },
    { name: "React", level: 85 },
    { name: "Python", level: 80 },
    { name: "Figma", level: 90 },
    { name: "Framer", level: 75 },
    { name: "MySQL", level: 70 },
    { name: "MongoDB", level: 75 }
  ];

  return (
    <section className="py-20 bg-white" id="skills">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4">Skills & Technologies</h2>
            <p className="text-lg text-slate-600">
              Tools and technologies I work with
            </p>
          </div>

          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span>{skill.name}</span>
                  <span className="text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-slate-700 to-slate-900 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}