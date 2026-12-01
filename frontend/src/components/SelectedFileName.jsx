import { FiX } from "react-icons/fi";

export default function SelectedFileName({ file, onClear, inline = false, showName = false }) {
  if (!file) return null;

  const clearButton = (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onClear();
      }}
      aria-label={`Remove ${file.name}`}
      title="Remove selected file"
      className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8102E]/40"
    >
      <FiX className="h-4 w-4" aria-hidden="true" />
    </button>
  );

  if (inline) {
    return (
      <span className="inline-flex min-w-0 flex-1 items-center gap-1">
        {showName && (
          <span className="min-w-0 flex-1 truncate text-sm text-gray-600" title={file.name}>
            {file.name}
          </span>
        )}
        {clearButton}
      </span>
    );
  }

  return (
    <div className="mt-2 flex min-w-0 items-center gap-2 text-xs">
      <span className="min-w-0 flex-1 truncate text-gray-600" title={file.name}>
        {file.name}
      </span>
      {clearButton}
    </div>
  );
}
