import { NextResponse } from "next/server";
import {
  getCourierFallbackUrl,
  getCourierName,
  isCourierCode,
} from "@/lib/couriers";
import { buildDemoTracking } from "@/lib/demoData";
import type { TrackingResponse } from "@/lib/types";
import {
  clampMessage,
  parseTrackingData,
  validateAwb,
} from "@/lib/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BINDERBYTE_ENDPOINT = "https://api.binderbyte.com/v1/track";
const UPSTREAM_TIMEOUT_MS = 15_000;

function jsonError(status: number, message: string) {
  return NextResponse.json({ status, message }, { status });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const awb = (searchParams.get("awb") ?? "").trim();
  const courier = (searchParams.get("courier") ?? "").trim().toLowerCase();

  if (!awb) {
    return jsonError(400, "Nomor resi wajib diisi");
  }
  const awbCheck = validateAwb(awb);
  if (!awbCheck.ok) {
    return jsonError(400, awbCheck.reason);
  }
  if (!courier || !isCourierCode(courier)) {
    return jsonError(400, "Kurir tidak valid");
  }

  const fallbackUrl = getCourierFallbackUrl(courier, awb);
  if (fallbackUrl) {
    const response: TrackingResponse = {
      status: 200,
      message:
        "Pelacakan kurir ini dialihkan ke situs resmi karena belum didukung BinderByte API.",
      fallback: {
        url: fallbackUrl,
        courier: getCourierName(courier),
        awb,
      },
    };
    return NextResponse.json(response);
  }

  const apiKey = process.env.BINDERBYTE_API_KEY;
  if (!apiKey) {
    return NextResponse.json(buildDemoTracking(awb, courier));
  }

  const url = new URL(BINDERBYTE_ENDPOINT);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("courier", courier);
  url.searchParams.set("awb", awb);

  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    UPSTREAM_TIMEOUT_MS,
  );

  try {
    const upstream = await fetch(url.toString(), {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    let payload: unknown;
    try {
      payload = await upstream.json();
    } catch {
      return jsonError(
        502,
        "Penyedia tracking mengembalikan respons yang tidak valid",
      );
    }

    const payloadObj =
      payload && typeof payload === "object"
        ? (payload as Record<string, unknown>)
        : {};

    const data = parseTrackingData(payloadObj.data);

    if (!upstream.ok || !data) {
      const upstreamStatus =
        typeof payloadObj.status === "number"
          ? payloadObj.status
          : upstream.status;
      return NextResponse.json(
        {
          status: upstreamStatus,
          message: clampMessage(
            payloadObj.message,
            "Gagal mengambil data resi dari penyedia",
          ),
        },
        { status: upstream.ok ? 502 : upstream.status },
      );
    }

    const response: TrackingResponse = {
      status: 200,
      message: clampMessage(payloadObj.message, "Successfully tracked package"),
      data,
    };
    return NextResponse.json(response);
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return jsonError(
        504,
        `Penyedia tracking tidak merespons dalam ${UPSTREAM_TIMEOUT_MS / 1000} detik`,
      );
    }
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan jaringan";
    return jsonError(502, clampMessage(message, "Terjadi kesalahan jaringan"));
  } finally {
    clearTimeout(timeoutId);
  }
}
