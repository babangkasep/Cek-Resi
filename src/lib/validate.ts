import type { TrackingData } from "./types";

export const AWB_MIN_LENGTH = 4;
export const AWB_MAX_LENGTH = 64;
/**
 * AWBs across Indonesian couriers are alphanumeric. We additionally allow
 * dot, hyphen, underscore, and forward slash because some couriers (e.g.
 * POS Indonesia) include these characters in their tracking numbers.
 */
export const AWB_PATTERN = /^[A-Za-z0-9._/-]+$/;

export type ValidationResult = { ok: true } | { ok: false; reason: string };

export function validateAwb(awb: string): ValidationResult {
  if (awb.length < AWB_MIN_LENGTH) {
    return {
      ok: false,
      reason: `Nomor resi minimal ${AWB_MIN_LENGTH} karakter`,
    };
  }
  if (awb.length > AWB_MAX_LENGTH) {
    return {
      ok: false,
      reason: `Nomor resi maksimal ${AWB_MAX_LENGTH} karakter`,
    };
  }
  if (!AWB_PATTERN.test(awb)) {
    return {
      ok: false,
      reason: "Nomor resi hanya boleh berisi huruf, angka, titik, garis bawah, garis miring, dan tanda hubung",
    };
  }
  return { ok: true };
}

export const MAX_HISTORY_ITEMS = 200;
export const MAX_MESSAGE_LENGTH = 500;

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Validates and normalizes an upstream BinderByte tracking response so the UI
 * never has to deal with missing or wrong-typed fields. Returns null if the
 * payload is so malformed that we can't reasonably display anything.
 */
export function parseTrackingData(value: unknown): TrackingData | null {
  if (!value || typeof value !== "object") return null;
  const obj = value as Record<string, unknown>;

  const summaryRaw = obj.summary;
  if (!summaryRaw || typeof summaryRaw !== "object") return null;
  const summary = summaryRaw as Record<string, unknown>;

  const detailRaw =
    obj.detail && typeof obj.detail === "object"
      ? (obj.detail as Record<string, unknown>)
      : {};

  const historyRaw = Array.isArray(obj.history) ? obj.history : [];

  return {
    summary: {
      awb: asString(summary.awb),
      courier: asString(summary.courier),
      service: asString(summary.service),
      status: asString(summary.status),
      date: asString(summary.date),
      desc: asString(summary.desc),
      amount: asString(summary.amount),
      weight: asString(summary.weight),
    },
    detail: {
      origin: asString(detailRaw.origin),
      destination: asString(detailRaw.destination),
      shipper: asString(detailRaw.shipper),
      receiver: asString(detailRaw.receiver),
    },
    history: historyRaw.slice(0, MAX_HISTORY_ITEMS).map((h) => {
      const item =
        h && typeof h === "object" ? (h as Record<string, unknown>) : {};
      return {
        date: asString(item.date),
        desc: asString(item.desc),
        location: asString(item.location),
      };
    }),
  };
}

export function clampMessage(message: unknown, fallback: string): string {
  const str = typeof message === "string" ? message : fallback;
  return str.length > MAX_MESSAGE_LENGTH
    ? `${str.slice(0, MAX_MESSAGE_LENGTH)}…`
    : str;
}
