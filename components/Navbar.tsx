export default function Navbar() {

  return (

    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/70 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-black text-black">
            AI
          </div>

          <div>

            <h1 className="font-black text-xl tracking-tight">
              AI Spend Audit
            </h1>

            <p className="text-xs text-zinc-400">
              Optimization Platform
            </p>

          </div>

        </div>

        <div className="hidden md:flex items-center gap-8 text-zinc-300">

          <button className="hover:text-white transition-all">
            Dashboard
          </button>

          <button className="hover:text-white transition-all">
            Analytics
          </button>

          <button className="hover:text-white transition-all">
            Reports
          </button>

          <button className="hover:text-white transition-all">
            AI Assistant
          </button>

        </div>

        <button className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-all font-semibold shadow-lg shadow-blue-500/20">
          Start Audit
        </button>

      </div>

    </nav>

  );
}