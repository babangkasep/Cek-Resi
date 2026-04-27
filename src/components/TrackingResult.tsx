import type { TrackingResponse } from "@/lib/types";

type Props = {
  response: TrackingResponse;
};

function StatusBadge({ status }: { status: string }) {
  const upper = status.toUpperCase();
  const isDelivered =
    upper.includes("DELIVERED") ||
    upper.includes("TERKIRIM") ||
    upper.includes("SELESAI");
  const isProblem =
    upper.includes("PROBLEM") ||
    upper.includes("RETUR") ||
    upper.includes("FAILED") ||
    upper.includes("CANCEL");
  const className = isDelivered
    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900"
    : isProblem
      ? "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border-red-200 dark:border-red-900"
      : "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border-blue-200 dark:border-blue-900";
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${className}`}
    >
      {status || "—"}
    </span>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100 break-words">
        {value || "—"}
      </dd>
    </div>
  );
}

export default function TrackingResult({ response }: Props) {
  const { summary, detail, history } = response.data;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800 overflow-hidden">
      {response.demo && (
        <div className="px-6 py-3 bg-amber-50 dark:bg-amber-950/40 border-b border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-sm">
          <strong>Mode demo:</strong> data di bawah ini adalah contoh. Set{" "}
          <code className="px-1 py-0.5 rounded bg-amber-100 dark:bg-amber-900/60 font-mono text-xs">
            BINDERBYTE_API_KEY
          </code>{" "}
          untuk melacak resi sungguhan.
        </div>
      )}

      <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Nomor Resi
            </p>
            <h2 className="mt-1 text-2xl font-bold font-mono text-slate-900 dark:text-slate-100 break-all">
              {summary.awb}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {summary.courier}
              {summary.service ? ` • ${summary.service}` : ""}
            </p>
          </div>
          <StatusBadge status={summary.status} />
        </div>

        <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <InfoRow label="Tanggal" value={summary.date} />
          <InfoRow label="Berat" value={summary.weight} />
          <InfoRow label="Asal" value={detail.origin} />
          <InfoRow label="Tujuan" value={detail.destination} />
          <InfoRow label="Pengirim" value={detail.shipper} />
          <InfoRow label="Penerima" value={detail.receiver} />
          {summary.desc && (
            <div className="col-span-2 sm:col-span-4">
              <InfoRow label="Keterangan" value={summary.desc} />
            </div>
          )}
        </dl>
      </div>

      <div className="p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">
          Riwayat Perjalanan
        </h3>
        {history.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Belum ada riwayat perjalanan.
          </p>
        ) : (
          <ol className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 space-y-6">
            {history.map((item, idx) => (
              <li key={`${item.date}-${idx}`} className="ml-6">
                <span
                  className={`absolute -left-[9px] flex items-center justify-center w-4 h-4 rounded-full ring-4 ring-white dark:ring-slate-900 ${
                    idx === 0
                      ? "bg-blue-600"
                      : "bg-slate-300 dark:bg-slate-600"
                  }`}
                  aria-hidden="true"
                />
                <time className="block text-xs font-mono text-slate-500 dark:text-slate-400">
                  {item.date}
                </time>
                <p className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.desc}
                </p>
                {item.location && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {item.location}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
