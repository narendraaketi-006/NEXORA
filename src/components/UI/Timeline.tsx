const steps = [
  {
    title: "Profile Analysis",
    desc: "AI analyzes your skills, interests and career goals.",
    icon: "🧠",
  },
  {
    title: "Learning Roadmap",
    desc: "Receive a personalized roadmap to achieve your target role.",
    icon: "🛣️",
  },
  {
    title: "Project Building",
    desc: "Build industry-level portfolio projects with AI guidance.",
    icon: "💻",
  },
  {
    title: "Interview Preparation",
    desc: "Practice with AI mock interviews and improve confidence.",
    icon: "🎤",
  },
  {
    title: "Placement Ready",
    desc: "Track your readiness score and apply with confidence.",
    icon: "🏆",
  },
];

export default function Timeline() {
  return (
    <section className="bg-[#05060a] py-28 px-6">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.35em] text-purple-400 text-sm">
            Journey
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Your Journey With NEXORA
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            From student to placement-ready professional, NEXORA guides every step.
          </p>

        </div>

        <div className="space-y-10">

          {steps.map((step, index) => (

            <div
              key={step.title}
              className="flex gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl hover:border-purple-500/30 transition"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-3xl">
                {step.icon}
              </div>

              <div>

                <p className="text-purple-400 font-semibold">
                  STEP {index + 1}
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-gray-400 leading-7">
                  {step.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
