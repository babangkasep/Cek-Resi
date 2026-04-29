"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { COURIERS } from "@/lib/couriers";
import type { TrackingResponse } from "@/lib/types";
import { AWB_MAX_LENGTH, validateAwb } from "@/lib/validate";
import TrackingResult from "./TrackingResult";
import TrackingFallbackCard from "./TrackingFallbackCard";

type Status = "idle" | "loading" | "success" | "error";

export default function TrackingForm() {
  const [awb, setAwb] = useState("");
  const [courier, setCourier] = useState<string>(COURIERS[0].code);
  const [status, setStatus] = useState<Status>("idle");
  const [data, setData] = useState<TrackingResponse | null>(null);
  const [error, setError] = useState<string>("");
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = awb.trim();
    if (!trimmed) {
      setStatus("error");
      setError("Nomor resi wajib diisi");
      return;
    }
    const check = validateAwb(trimmed);
    if (!check.ok) {
      setStatus("error");
      setError(check.reason);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("loading");
    setError("");
    setData(null);

    try {
      const params = new URLSearchParams({ awb: trimmed, courier });
      const res = await fetch(`/api/track?${params.toString()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      const json = (await res.json()) as TrackingResponse & { message?: string };
      if (controller.signal.aborted) return;
      if (!res.ok || (!json.data && !json.fallback)) {
        setStatus("error");
        setError(json.message || "Gagal melacak resi");
        return;
      }
      setData(json);
      setStatus("success");
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setStatus("error");
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  }

  const isLoading = status === "loading";

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form
        onSubmit={onSubmit}
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 sm:p-8 border border-slate-200 dark:border-slate-800"
      >
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-4">
          <div>
            <label
              htmlFor="awb"
              className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
            >
              Nomor Resi
            </label>
            <input
              id="awb"
              name="awb"
              type="text"
              inputMode="text"
              autoComplete="off"
              maxLength={AWB_MAX_LENGTH}
              placeholder="Contoh: JP6961181926"
              value={awb}
              onChange={(e) => setAwb(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            />
          </div>
          <div>
            <label
              htmlFor="courier"
              className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
            >
              Kurir
            </label>
            <select
              id="courier"
              name="courier"
              value={courier}
              onChange={(e) => setCourier(e.target.value)}
              disabled={isLoading}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
            >
              {COURIERS.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Melacak...
            </>
          ) : (
            <>Lacak Resi</>
          )}
        </button>

        {status === "error" && error && (
          <div
            role="alert"
            className="mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm"
          >
            {error}
          </div>
        )}
      </form>

      {status === "success" && data?.fallback && (
        <div className="mt-8">
          <TrackingFallbackCard
            fallback={data.fallback}
            message={data.message}
          />
        </div>
      )}

      {status === "success" && data?.data && (
        <div className="mt-8">
          <TrackingResult data={data.data} demo={data.demo} />
        </div>
      )}
    </div>
  );
}
