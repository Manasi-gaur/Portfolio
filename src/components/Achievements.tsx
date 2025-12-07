import { Award, Star, Trophy } from "lucide-react";

export function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: "Gold Olympiad in Science",
      description: "Won gold medal in Science Olympiad",
      date: "2024"
    },
    {
      icon: Award,
      title: "Idea Spark Winner",
      description: "Won Idea Spark competition",
      date: "2024"
    },
    {
      icon: Star,
      title: "Hackathon Team Lead",
      description: "Handled a team of five in hackathon",
      date: "2023"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="mb-4">Achievements</h2>
            <p className="text-lg text-slate-600">
              Milestones and recognition along the way
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200"
              >
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
                  <achievement.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-sm text-slate-500 mb-2">{achievement.date}</div>
                <h3 className="mb-2">{achievement.title}</h3>
                <p className="text-slate-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}