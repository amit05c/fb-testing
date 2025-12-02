// types/qr.ts
export type QRItem = {
  id: string;
  title: string;
  payload: string;
  tags?: string[];
  createdAt?: string;
};