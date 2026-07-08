export default function DashboardPreview() {
  return (
    <section className="relative bg-[#05060a] py-28 px-6">

      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-[0.35em] text-sm">
            AI Dashboard
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Your Career,
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-blue-400 bg-clip-text text-transparent">
              {" "}Visualized
            </span>
          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto">
            Track everything in one place—from resume performance and
            interview readiness to coding progress and placement predictions.
          </p>

        </div>

        {/* Dashboard */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-3xl p-10 shadow-2xl">

          {/* Top */}
          <div className="flex justify-between items-center mb-10">

            <h3 className="text-2xl font-bold">
              AI Career Dashboard
            </h3>

            <span className="rounded-full bg-green-500/20 px-4 py-2 text-green-400 text-sm">
              ● Online
            </span>

          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6">

            <div className="rounded-2xl bg-[#11131d] p-6 border border-white/10">

              <p className="text-gray-400">Resume Score</p>

              <h2 className="text-5xl mt-3 font-bold text-green-400">
                96%
              </h2>

              <div className="mt-5 h-2 rounded-full bg-gray-800">

                <div className="h-full w-[96%] rounded-full bg-green-400"></div>

              </div>

            </div>

            <div className="rounded-2xl bg-[#11131d] p-6 border border-white/10">

              <p className="text-gray-400">Placement Readiness</p>

              <h2 className="text-5xl mt-3 font-bold text-blue-400">
                91%
              </h2>

              <div className="mt-5 h-2 rounded-full bg-gray-800">

                <div className="h-full w-[91%] rounded-full bg-blue-400"></div>

              </div>

            </div>

            <div className="rounded-2xl bg-[#11131d] p-6 border border-white/10">

              <p className="text-gray-400">Skills Completed</p>

              <h2 className="text-5xl mt-3 font-bold text-purple-400">
                78%
              </h2>

              <div className="mt-5 h-2 rounded-full bg-gray-800">

                <div className="h-full w-[78%] rounded-full bg-purple-400"></div>

              </div>

            </div>

          </div>

          {/* AI Suggestions */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-[#11131d] p-8">

            <h3 className="text-xl font-semibold mb-6">
              🤖 AI Suggestions
            </h3>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span>Complete React Portfolio Project</span>
                <span className="text-green-400">✓</span>
              </div>

              <div className="flex justify-between">
                <span>Practice DSA (20 Questions)</span>
                <span className="text-yellow-400">In Progress</span>
              </div>

              <div className="flex justify-between">
                <span>Mock Interview</span>
                <span className="text-red-400">Pending</span>
              </div>

              <div className="flex justify-between">
                <span>Resume ATS Optimization</span>
                <span className="text-green-400">✓</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}