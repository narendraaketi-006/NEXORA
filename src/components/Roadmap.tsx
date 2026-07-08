"use client";

const roadmap = [
  {
    number: "01",
    title: "Foundation",
    description:
      "Building the core NEXORA architecture, AI engine, and futuristic workspace."
  },

  {
    number: "02",
    title: "Intelligence",
    description:
      "Creating multiple AI agents that collaborate and solve complex problems."
  },

  {
    number: "03",
    title: "Evolution",
    description:
      "Adding memory, learning systems, automation, and personalized intelligence."
  },

  {
    number: "04",
    title: "Expansion",
    description:
      "Transforming NEXORA into a complete AI operating ecosystem."
  }
];


export default function Roadmap() {

  return (

    <section className="relative z-20 px-6 py-32">


      <div className="mx-auto max-w-5xl">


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
          The Ascent
        </h2>


        <p
          className="
          mt-6
          text-center
          text-gray-300
          text-lg
          "
        >
          The journey from an idea into a new generation AI ecosystem.
        </p>



        <div className="mt-20 space-y-8">


          {roadmap.map((item)=>(

            <div
              key={item.number}
              className="
              group
              flex
              gap-8
              rounded-3xl
              border
              border-white/10
              bg-white/10
              p-8
              backdrop-blur-xl
              transition
              hover:-translate-y-2
              hover:bg-white/20
              "
            >


              <div
                className="
                text-5xl
                font-black
                text-cyan-400
                "
              >
                {item.number}
              </div>



              <div>

                <h3
                  className="
                  text-3xl
                  font-bold
                  "
                >
                  {item.title}
                </h3>


                <p
                  className="
                  mt-3
                  text-gray-300
                  "
                >
                  {item.description}
                </p>


              </div>


            </div>

          ))}


        </div>


      </div>


    </section>

  );
}