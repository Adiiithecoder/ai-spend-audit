export default function Analytics() {

  return (

    <section className="px-6 py-20">

      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">

          <div>

            <h2 className="text-5xl font-black mb-3">
              AI Spend Analytics
            </h2>

            <p className="text-zinc-400 text-lg">
              Monitor optimization performance and operational savings.
            </p>

          </div>

          <div className="px-5 py-3 rounded-2xl border border-zinc-700 bg-zinc-900/60 backdrop-blur-md text-sm text-zinc-300 w-fit">
            Live Optimization Metrics
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="card-hover relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8">

            <div className="absolute inset-0 bg-blue-500/10 blur-3xl"></div>

            <div className="relative z-10">

              <p className="text-zinc-400 mb-4 text-lg">
                Yearly AI Spend
              </p>

              <h3 className="text-6xl font-black mb-6">
                $240
              </h3>

              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[72%] bg-blue-500 rounded-full"></div>
              </div>

              <p className="mt-4 text-zinc-500 text-sm">
                Current operational AI expenses across platforms.
              </p>

            </div>

          </div>

          <div className="card-hover relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8">

            <div className="absolute inset-0 bg-cyan-500/10 blur-3xl"></div>

            <div className="relative z-10">

              <p className="text-zinc-400 mb-4 text-lg">
                Estimated Savings
              </p>

              <h3 className="text-6xl font-black mb-6">
                $48
              </h3>

              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[48%] bg-cyan-400 rounded-full"></div>
              </div>

              <p className="mt-4 text-zinc-500 text-sm">
                Predicted savings through optimization strategies.
              </p>

            </div>

          </div>

          <div className="card-hover relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8">

            <div className="absolute inset-0 bg-purple-500/10 blur-3xl"></div>

            <div className="relative z-10">

              <p className="text-zinc-400 mb-4 text-lg">
                Optimization Score
              </p>

              <h3 className="text-6xl font-black mb-6">
                92%
              </h3>

              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-purple-400 rounded-full"></div>
              </div>

              <p className="mt-4 text-zinc-500 text-sm">
                Overall AI infrastructure efficiency rating.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}