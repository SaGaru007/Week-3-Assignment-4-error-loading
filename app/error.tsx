"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="p-4 bg-red-100 border border-red-400 rounded">
      <h2 className="text-red-600 font-bold">
        Something went wrong!
      </h2>

      <button
        onClick={() => reset()}
        className="mt-3 px-4 py-2 bg-red-600 text-white rounded"
      >
        Try Again
      </button>
    </div>
  );
}
