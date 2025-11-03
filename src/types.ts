export type Category = "Điện tử" | "Quần áo" | "Đồ ăn" | "Sách" | "Khác";

export const CATEGORIES: Category[] = [
  "Điện tử",
  "Quần áo",
  "Đồ ăn",
  "Sách",
  "Khác",
];

export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number; // VND
  soLuong: number; // integer
  moTa: string;
}

export type ProductInput = Omit<Product, "id">;
