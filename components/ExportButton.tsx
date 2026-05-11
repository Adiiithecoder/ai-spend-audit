type ExportButtonProps = {
  data: any[];
};

export default function ExportButton({
  data,
}: ExportButtonProps) {

  function handleExport() {

    const fileData = JSON.stringify(
      data,
      null,
      2
    );

    const blob = new Blob(
      [fileData],
      {
        type: "application/json",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "ai-audit-report.json";

    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <button
      onClick={handleExport}
      className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
    >
      Export Audit Report
    </button>
  );
}