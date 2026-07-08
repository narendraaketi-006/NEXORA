export default function TrustedBy() {
  const companies = [
    "Google",
    "Microsoft",
    "Amazon",
    "OpenAI",
    "Adobe",
    "Infosys",
  ];

  return (
    <section className="relative py-16 bg-[#05060a] border-y border-white/5">

      <p className="text-center text-gray-500 uppercase tracking-[0.35em] text-xs">
        Inspired by technologies used across the industry
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-8">

        {companies.map((company) => (
          <div
            key={company}
            className="rounded-xl border border-white/10 bg-white/5 px-8 py-4 text-lg font-semibold text-gray-300 backdrop-blur-xl transition duration-300 hover:border-purple-500/40 hover:text-white hover:scale-105"
          >
            {company}
          </div>
        ))}

      </div>

    </section>
  );
}