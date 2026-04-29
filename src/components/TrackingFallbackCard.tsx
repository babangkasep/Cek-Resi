import type { TrackingFallback } from "@/lib/types";

type Props = {
  fallback: TrackingFallback;
  message: string;
};

export default function TrackingFallbackCard({ fallback, message }: Props) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Nomor Resi
            </p>
            <h2 className="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 break-all">
              {fallback.awb}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {fallback.courier}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-700 dark:text-slate-300">
          {message}
        </p>

        <a
          href={fallback.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold shadow-sm transition-colors"
        >
          Lacak di {fallback.courier}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </a>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 break-all">
          Akan membuka{" "}
          <a
            href={fallback.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-slate-700 dark:hover:text-slate-300"
          >
            {fallback.url}
          </a>{" "}
          di tab baru.
        </p>
      </div>
    </div>
  );
}
