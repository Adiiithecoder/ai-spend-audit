"use client";

import { useEffect, useState, ComponentType } from "react";
import { runAudit } from "@/lib/auditEngine";
import ResultCard from "./ResultCard";
import Analytics from "./Analytics";
import ExportButton from "./ExportButton";
import {motion} from "framer-motion";
import AIInsights from "./AIInsights"; 
import AIChat from "./AIChats";
const AnalyticsWithData = Analytics as ComponentType<{ data: any[] }>;
export default function AuditForm() {
  const [toolName, setToolName] = useState("");
  const [monthlyCost, setMonthlyCost] = useState("");
  const [teamSize, setTeamSize] = useState("");

  const [result, setResult] = useState<any>(null);

  const [loading, setLoading] = useState(false);

  const [auditHistory, setAuditHistory] = useState<any[]>([]);

  useEffect(() => {
    const savedAudits = localStorage.getItem("auditHistory");
    if (savedAudits) {
      setAuditHistory(JSON.parse(savedAudits));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("auditHistory", JSON.stringify(auditHistory));
  }, [auditHistory]);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    const auditResult = runAudit({
      toolName,
      monthlyCost: Number(monthlyCost),
      teamSize: Number(teamSize),
    });

    setResult(auditResult);

    setAuditHistory((prev) => [
      auditResult,
      ...prev,
    ]);

    setLoading(false);
  }

  return (
    <section className="bg-black px-6 py-24">

      <div className="max-w-3xl mx-auto bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

        <h2 className="text-4xl font-bold text-white mb-8">
          Start Your AI Audit
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >

          <div>
            <label className="block text-white mb-2">
              AI Tool Name
            </label>

            <input
              type="text"
              placeholder="ChatGPT, Cursor, Claude..."
              value={toolName}
              onChange={(e) =>
                setToolName(e.target.value)
              }
              className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-white mb-2">
              Monthly Cost ($)
            </label>

            <input
              type="number"
              placeholder="20"
              value={monthlyCost}
              onChange={(e) =>
                setMonthlyCost(e.target.value)
              }
              className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none"
            />
          </div>

          <div>
            <label className="block text-white mb-2">
              Team Size
            </label>

            <input
              type="number"
              placeholder="5"
              value={teamSize}
              onChange={(e) =>
                setTeamSize(e.target.value)
              }
              className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 text-white outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-xl font-semibold hover:scale-[1.02] transition disabled:opacity-50"
          >
            {loading
              ? "Analyzing..."
              : "Run Audit"}
          </button>

          {result && (
            <div className="mt-10 animate-in fade-in duration-700">

              <h3 className="text-3xl font-bold text-white mb-6">
                Audit Results
              </h3>
              <div className="mb-6" >
                <ExportButton data={auditHistory} />
                <AIInsights result={result} />
                <AIChat />
              </div>

              <div className="grid md:grid-cols-3 gap-4">

                <ResultCard
                  label="Yearly Spend"
                  value={`$${result.yearlySpend}`}
                />

                <ResultCard
                  label="Estimated Savings"
                  value={`$${result.estimatedSavings}`}
                />

                <div
                  className={`rounded-2xl p-6 border ${
                    result.optimizationScore >= 85
                      ? "bg-green-950 border-green-700"
                      : result.optimizationScore >= 70
                      ? "bg-yellow-950 border-yellow-700"
                      : "bg-red-950 border-red-700"
                  }`}
                >

                  <p className="text-sm text-gray-300 mb-2">
                    Optimization Score
                  </p>

                  <h3 className="text-4xl font-bold text-white">
                    {result.optimizationScore}%
                  </h3>

                  <div className="w-full bg-black/40 rounded-full h-3 mt-4">

                    <div
                      className="bg-white h-3 rounded-full transition-all duration-700"
                      style={{
                        width: `${result.optimizationScore}%`,
                      }}
                    />

                  </div>

                </div>

              </div>

              <div className="bg-black border border-zinc-700 rounded-2xl p-6 mt-6">

                <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">
                  AI Recommendation
                </p>

                <p className="text-white text-lg leading-relaxed">
                  {result.recommendation}
                </p>

              </div>

            </div>
          )}

        </form>

        {auditHistory.length > 0 && (
          <div className="mt-16">

            <h3 className="text-3xl font-bold text-white mb-6">
              Audit History
            </h3>

            <div className="space-y-4">

              {auditHistory.map((audit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-gray-400 text-sm">
                        Optimization Score
                      </p>

                      <h4 className="text-2xl font-bold text-white">
                        {audit.optimizationScore}%
                      </h4>
                    </div>

                    <div className="text-right">
                      <p className="text-gray-400 text-sm">
                        Estimated Savings
                      </p>

                      <h4 className="text-2xl font-bold text-white">
                        ${audit.estimatedSavings}
                      </h4>
                    </div>

                  </div>

                  <p className="text-gray-300 mt-4">
                    {audit.recommendation}
                  </p>

                </motion.div>
              ))}

            </div>

          </div>
        )}

      </div>
{auditHistory.length > 0 && (
        <AnalyticsWithData data={auditHistory} />
      )}
    </section>
  );
} 