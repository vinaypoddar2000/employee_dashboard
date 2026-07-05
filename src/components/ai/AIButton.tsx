interface Props {
  loading: boolean;
  onClick: () => void;
}

export default function AIButton({
  loading,
  onClick,
}: Props) {
  return (
    <button
      disabled={loading}
      onClick={onClick}
      className="rounded-lg bg-blue-600 px-4 py-2 text-white disabled:opacity-60"
    >
      {loading
        ? "Generating..."
        : "✨ AI Summarize"}
    </button>
  );
}