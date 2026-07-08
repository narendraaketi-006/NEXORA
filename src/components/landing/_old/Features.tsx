const features = [
  {
    title: "AI Career Roadmap",
    description:
      "Receive a personalized roadmap based on your current skills and dream career.",
    icon: "🧭",
  },
  {
    title: "Resume Intelligence",
    description:
      "Analyze your resume with AI and optimize it for ATS systems.",
    icon: "📄",
  },
  {
    title: "Interview Coach",
    description:
      "Practice with AI-powered mock interviews and receive instant feedback.",
    icon: "🎤",
  },
  {
    title: "Skill Analytics",
    description:
      "Track your learning progress with beautiful dashboards and insights.",
    icon: "📊",
  },
  {
    title: "Project Builder",
    description:
      "Generate portfolio-worthy projects with AI guidance.",
    icon: "🚀",
  },
  {
    title: "Placement Predictor",
    description:
      "Know how ready you are for placements using AI scoring.",
    icon: "🎯",
  },
];

export default function Features() {
  return (
    <section className="bg-[#05060a] py-28 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center">

          <p className="uppercase tracking-[0.3em] text-purple-400 text-sm">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-bold text-white">
            Everything You Need
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-400">
            One platform for learning, preparing, building projects,
            and achieving placements.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.25)]"
            >

              <div className="text-5xl">
                {feature.icon}
              </div>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-400 leading-7">
                {feature.description}
              </p>

              <button className="mt-8 text-purple-400 font-semibold group-hover:translate-x-2 transition">
                Learn More →
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}