export default function Hero() {

  return (

    <section className="relative px-6 py-28 overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/20 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-400/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center float-animation ">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-700 bg-zinc-900/70 backdrop-blur-md text-sm text-zinc-300 mb-8">

          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

          AI Optimization Platform Live

        </div>

        <h1 className="text-6xl md:text-7xl font-black leading-tight mb-8">

          Optimize Your

          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            {" "}AI Spending
          </span>

        </h1>

        <p className="text-zinc-400 text-xl max-w-3xl mx-auto leading-relaxed mb-12">

          Analyze AI subscriptions, reduce unnecessary operational costs,
          and improve infrastructure efficiency using intelligent optimization insights.

        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-5">

          <button className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 font-bold text-lg shadow-2xl shadow-blue-500/30">

            Start Free Audit

          </button>

          <button className="px-8 py-4 rounded-2xl border border-zinc-700 bg-zinc-900/60 backdrop-blur-md hover:border-zinc-500 font-bold text-lg">

            View Analytics

          </button>

        </div>

      </div>

    </section>

  );
}