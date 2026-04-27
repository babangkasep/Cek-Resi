export type CourierCode =
  | "jne"
  | "pos"
  | "jnt"
  | "sicepat"
  | "tiki"
  | "anteraja"
  | "wahana"
  | "ninja"
  | "lion"
  | "spx";

export type Courier = {
  code: CourierCode;
  name: string;
  /**
   * Couriers BinderByte API does not support natively. We redirect users to
   * the courier's official tracking page instead.
   */
  fallbackUrl?: (awb: string) => string;
};

export const COURIERS: Courier[] = [
  { code: "jne", name: "JNE Express" },
  { code: "jnt", name: "J&T Express" },
  { code: "sicepat", name: "SiCepat" },
  { code: "pos", name: "POS Indonesia" },
  { code: "tiki", name: "TIKI" },
  { code: "anteraja", name: "AnterAja" },
  { code: "wahana", name: "Wahana" },
  { code: "ninja", name: "Ninja Xpress" },
  { code: "lion", name: "Lion Parcel" },
  {
    code: "spx",
    name: "SPX (Shopee Express)",
    fallbackUrl: (awb) =>
      `https://spx.co.id/track?${encodeURIComponent(awb)}`,
  },
];

export const COURIER_CODES = COURIERS.map((c) => c.code);

export function isCourierCode(value: string): value is CourierCode {
  return (COURIER_CODES as string[]).includes(value);
}

export function getCourierName(code: string): string {
  return COURIERS.find((c) => c.code === code)?.name ?? code.toUpperCase();
}

export function getCourierFallbackUrl(
  code: string,
  awb: string,
): string | null {
  const courier = COURIERS.find((c) => c.code === code);
  return courier?.fallbackUrl?.(awb) ?? null;
}
