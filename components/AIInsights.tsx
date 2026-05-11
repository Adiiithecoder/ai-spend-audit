type AIInsightsProps = {
  result: any;
};

export default function AIInsights({
  result,
}: AIInsightsProps) {

  if (!result) return null;

  const insights = [];

  if (result.optimizationScore < 70) {
    insights.push(
      "Your AI spending efficiency is below industry average."
    );
  }

  if (result.estimatedSavings > 500) {
    insights.push(
      "High savings opportunity detected across subscriptions."
    );
  }

  if (result.optimizationScore >= 85) {
    insights.push(
      "Your current AI stack appears highly optimized."
    );
  }

  insights.push(
    "Consider quarterly AI subscription reviews."
  );

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 mt-10">

      <div className="flex items-center gap-3 mb-6">

        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

        <h3 className="text-3xl font-bold text-white">
          AI Insights
        </h3>

      </div>

      <div className="space-y-4">

        {insights.map((insight, index) => (
          <div
            key={index}
            className="bg-black border border-zinc-800 rounded-2xl p-4"
          >

            <p className="text-gray-300">
              {insight}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}