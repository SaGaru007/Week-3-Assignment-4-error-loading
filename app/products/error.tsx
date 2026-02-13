"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-4 bg-yellow-100 border border-yellow-400 rounded">
      <h2 className="text-yellow-600 font-bold">
        Error loading products!
      </h2>

      <p className="text-sm mt-2">{error.message}</p>

      <button
        onClick={() => reset()}
        className="mt-3 px-4 py-2 bg-yellow-600 text-white rounded"
      >
        Retry
      </button>
    </div>
  );
}
