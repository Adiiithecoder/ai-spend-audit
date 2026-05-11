export default function Stats() {
  return (
    <section className="bg-black px-6 py-24">
      
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800 rounded-3xl p-10 text-center">
            <h3 className="text-5xl font-bold text-white">
              $24K+
            </h3>

            <p className="text-gray-400 mt-4">
              Estimated AI Cost Savings
            </p>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800 rounded-3xl p-10 text-center">
            <h3 className="text-5xl font-bold text-white">
              92%
            </h3>

            <p className="text-gray-400 mt-4">
              Optimization Accuracy
            </p>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-800 rounded-3xl p-10 text-center">
            <h3 className="text-5xl font-bold text-white">
              120+
            </h3>

            <p className="text-gray-400 mt-4">
              AI Tools Supported
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}