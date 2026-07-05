interface Props {
  open: boolean;
  title: string;
  summary: string;
  onClose: () => void;
}

export default function SummaryModal({
  open,
  title,
  summary,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-xl rounded-xl bg-white dark:bg-gray-800 p-6 shadow-lg">
        <h2 className="text-2xl font-bold">
          AI Summary
        </h2>

        <h3 className="mt-2 font-semibold">
          {title}
        </h3>

        <pre className="mt-6 whitespace-pre-wrap font-sans">
          {summary}
        </pre>

        <button
          onClick={onClose}
          className="mt-8 rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}