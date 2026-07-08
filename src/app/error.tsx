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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05060a] text-white">
      <h1 className="text-4xl font-bold text-red-500">
        Something went wrong
      </h1>

      <p className="mt-4 text-gray-400">
        An unexpected error occurred.
      </p>

      <button
        onClick={reset}
        className="mt-8 rounded-xl bg-violet-600 px-6 py-3 transition hover:bg-violet-500"
      >
        Try Again
      </button>
    </div>
  );
}