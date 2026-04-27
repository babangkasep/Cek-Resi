import type { TrackingResponse } from "./types";
import { getCourierName } from "./couriers";

export function buildDemoTracking(
  awb: string,
  courier: string,
): TrackingResponse {
  const now = new Date();
  const fmt = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate(),
    ).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(
      d.getMinutes(),
    ).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;

  const minus = (hours: number) => {
    const d = new Date(now.getTime() - hours * 3600_000);
    return fmt(d);
  };

  return {
    status: 200,
    message: "Demo mode — set BINDERBYTE_API_KEY to use real data",
    demo: true,
    data: {
      summary: {
        awb: awb || "DEMO123456789",
        courier: getCourierName(courier),
        service: "REG",
        status: "DELIVERED",
        date: minus(0),
        desc: "Paket telah diterima",
        amount: "1",
        weight: "1 kg",
      },
      detail: {
        origin: "JAKARTA",
        destination: "BANDUNG",
        shipper: "Toko Demo",
        receiver: "Pelanggan Demo",
      },
      history: [
        {
          date: minus(0),
          desc: "TERKIRIM: DROP POINT [BANDUNG] (DITERIMA OLEH: PELANGGAN DEMO)",
          location: "BANDUNG",
        },
        {
          date: minus(3),
          desc: "SEDANG DIANTAR KE PENERIMA",
          location: "BANDUNG",
        },
        {
          date: minus(12),
          desc: "TIBA DI HUB BANDUNG",
          location: "BANDUNG",
        },
        {
          date: minus(24),
          desc: "DALAM PERJALANAN MENUJU HUB BANDUNG",
          location: "JAKARTA",
        },
        {
          date: minus(36),
          desc: "PAKET DITERIMA DI HUB JAKARTA",
          location: "JAKARTA",
        },
      ],
    },
  };
}
