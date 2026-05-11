import {motion} from "framer-motion";
type ResultCardProps = {
  label: string;
  value: string;
};

export default function ResultCard({
  label,
  value,
}: ResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
    >

      <p className="text-gray-400 text-sm mb-2">
        {label}
      </p>

      <h3 className="text-3xl font-bold text-white">
        {value}
      </h3>

    </ motion.div>
  );
}