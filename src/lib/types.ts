export type TrackingSummary = {
  awb: string;
  courier: string;
  service: string;
  status: string;
  date: string;
  desc: string;
  amount: string;
  weight: string;
};

export type TrackingDetail = {
  origin: string;
  destination: string;
  shipper: string;
  receiver: string;
};

export type TrackingHistoryItem = {
  date: string;
  desc: string;
  location: string;
};

export type TrackingData = {
  summary: TrackingSummary;
  detail: TrackingDetail;
  history: TrackingHistoryItem[];
};

export type TrackingFallback = {
  url: string;
  courier: string;
  awb: string;
};

export type TrackingResponse = {
  status: number;
  message: string;
  data?: TrackingData;
  demo?: boolean;
  fallback?: TrackingFallback;
};

export type TrackingError = {
  status: number;
  message: string;
};
