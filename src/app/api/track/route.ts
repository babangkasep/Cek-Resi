import { NextResponse } from "next/server";
import {
  getCourierFallbackUrl,
  getCourierName,
  isCourierCode,
} from "@/lib/couriers";
import { buildDemoTracking } from "@/lib/demoData";
import type { TrackingResponse } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const BINDERBYTE_ENDPOINT = "https://api.binderbyte.com/v1/track";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const awb = (searchParams.get("awb") ?? "").trim();
  const courier = (searchParams.get("courier") ?? "").trim().toLowerCase();

  if (!awb) {
    return NextResponse.json(
      { status: 400, message: "Nomor resi wajib diisi" },
      { status: 400 },
    );
  }
  if (!courier || !isCourierCode(courier)) {
    return NextResponse.json(
      { status: 400, message: "Kurir tidak valid" },
      { status: 400 },
    );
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

  try {
    const upstream = await fetch(url.toString(), {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    const payload = (await upstream.json()) as Partial<TrackingResponse> & {
      status?: number;
      message?: string;
    };

    if (!upstream.ok || !payload.data) {
      return NextResponse.json(
        {
          status: payload.status ?? upstream.status,
          message:
            payload.message ?? "Gagal mengambil data resi dari penyedia",
        },
        { status: upstream.ok ? 502 : upstream.status },
      );
    }

    return NextResponse.json(payload as TrackingResponse);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Terjadi kesalahan jaringan";
    return NextResponse.json(
      { status: 502, message },
      { status: 502 },
    );
  }
}
