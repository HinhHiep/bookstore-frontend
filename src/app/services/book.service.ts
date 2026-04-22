import api from "./api";
import { BookUI } from "../types/book";

export const getBooks = async (): Promise<BookUI[]> => {
  const res = await api.get("/books");

  const books = res.data.data;

  return books.slice(0, 4).map((b: any) => ({
    id: b.id,
    title: b.title,
    author: b.author,

    // 👇 format giá
    price: Number(b.price).toLocaleString("vi-VN") + "đ",
    originalPrice:
      Number(b.originalPrice).toLocaleString("vi-VN") + "đ",

    // 👇 thêm %
    discount: b.discount + "%",

    // 👇 fake tạm (vì backend chưa có)
    rating: 4.5,

    // 👇 ảnh giả (hoặc bạn có thể thêm field sau)
    image: `https://picsum.photos/200/300?random=${b.id}`,
  }));
};