const features = [

  {
    title: "AI Cost Optimization",
    description:
      "Identify unnecessary AI expenses and reduce operational spending intelligently.",
  },

  {
    title: "Real-Time Analytics",
    description:
      "Monitor AI usage patterns, subscription costs, and infrastructure efficiency live.",
  },

  {
    title: "Smart Recommendations",
    description:
      "Receive AI-generated suggestions for improving ROI and reducing waste.",
  },

  {
    title: "Enterprise Insights",
    description:
      "Gain visibility into organization-wide AI spending and optimization opportunities.",
  },

];

export default function Features() {

  return (

    <section className="px-6 py-24">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">

          <div className="inline-flex px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900/70 text-sm text-zinc-300 mb-6">

            Platform Features

          </div>

          <h2 className="text-5xl font-black mb-6">

            Everything You Need To

            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {" "}Optimize AI Costs
            </span>

          </h2>

          <p className="text-zinc-400 text-lg max-w-3xl mx-auto">

            A complete optimization platform designed to monitor,
            analyze, and reduce AI operational expenses efficiently.

          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {features.map((feature, index) => (

            <div
              key={index}
              className="card-hover relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8"
            >

              <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 transition-all duration-500"></div>

              <div className="relative z-10">

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 mb-6"></div>

                <h3 className="text-2xl font-bold mb-4">
                  {feature.title}
                </h3>

                <p className="text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}