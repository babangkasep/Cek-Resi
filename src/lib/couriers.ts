export type CourierCode =
  | "jne"
  | "pos"
  | "jnt"
  | "sicepat"
  | "tiki"
  | "anteraja"
  | "wahana"
  | "ninja"
  | "lion";

export type Courier = {
  code: CourierCode;
  name: string;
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
];

export const COURIER_CODES = COURIERS.map((c) => c.code);

export function isCourierCode(value: string): value is CourierCode {
  return (COURIER_CODES as string[]).includes(value);
}

export function getCourierName(code: string): string {
  return COURIERS.find((c) => c.code === code)?.name ?? code.toUpperCase();
}
