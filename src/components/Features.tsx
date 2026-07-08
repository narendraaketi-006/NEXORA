"use client";

const features = [
  {
    icon: "🧠",
    title: "Multi-Agent Intelligence",
    description:
      "Multiple AI agents collaborate together like a digital brain."
  },

  {
    icon: "💻",
    title: "AI Code Studio",
    description:
      "Generate, debug, and improve code with intelligent assistants."
  },

  {
    icon: "📊",
    title: "Data Intelligence",
    description:
      "Analyze complex information and transform it into insights."
  },

  {
    icon: "🧬",
    title: "AI Memory",
    description:
      "A learning system that remembers context and improves over time."
  },

  {
    icon: "⚡",
    title: "Real-Time Processing",
    description:
      "Fast AI responses with powerful modern models."
  },

  {
    icon: "🌎",
    title: "Future Expansion",
    description:
      "Built to evolve into a complete AI operating system."
  }
];


export default function Features() {
  return (
    <section className="relative z-20 px-6 py-32">

      <div className="mx-auto max-w-6xl">


        <h2
          className="
          text-center
          text-5xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          Powerful Intelligence
        </h2>


        <p
          className="
          mx-auto
          mt-6
          max-w-3xl
          text-center
          text-gray-300
          text-lg
          "
        >
          NEXORA combines multiple intelligent systems
          into one futuristic workspace.
        </p>



        <div
          className="
          mt-16
          grid
          gap-8
          md:grid-cols-3
          "
        >

          {features.map((feature)=>(
            
            <div
              key={feature.title}
              className="
              rounded-3xl
              border
              border-white/10
              bg-white/10
              p-8
              backdrop-blur-xl
              transition
              hover:-translate-y-3
              hover:bg-white/20
              "
            >

              <div className="text-5xl">
                {feature.icon}
              </div>


              <h3
                className="
                mt-6
                text-2xl
                font-bold
                "
              >
                {feature.title}
              </h3>


              <p
                className="
                mt-4
                text-gray-300
                "
              >
                {feature.description}
              </p>


            </div>

          ))}


        </div>


      </div>

    </section>
  );
}