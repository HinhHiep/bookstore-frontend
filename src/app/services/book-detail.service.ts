import api from "./api";
import { BookDetailUI, BookReviewUI } from "../types/book";

const FALLBACK_BOOK_IMAGE = "https://picsum.photos/600/900?grayscale";

interface BackendBookImage {
  id: string;
  url: string;
  isPrimary?: boolean;
}

interface BackendBookReview {
  id: string;
  rating: number;
  comment?: string | null;
  createdAt: string;
  user?: {
    fullName?: string | null;
    userName?: string | null;
  };
}

interface BackendBookDetail {
  id: string;
  title: string;
  author: string;
  description?: string | null;
  price: number | string;
  originalPrice?: number | string | null;
  discount?: number | string | null;
  stock?: number | null;
  translator?: string | null;
  publisher?: string | null;
  publishYear?: number | null;
  pages?: number | null;
  dimensions?: string | null;
  weight?: string | null;
  format?: string | null;
  language?: string | null;
  rating?: number | null;
  totalReviews?: number | null;
  highlights?: string[] | null;
  images?: BackendBookImage[] | null;
  reviews?: BackendBookReview[] | null;
  category?: {
    name?: string | null;
  } | null;
}

const formatPrice = (value?: number | string | null) =>
  `${Number(value ?? 0).toLocaleString("vi-VN")}đ`;

const formatDiscount = (value?: number | string | null) => {
  const amount = Number(value ?? 0);
  return amount > 0 ? `${amount}%` : "0%";
};

const mapReview = (review: BackendBookReview): BookReviewUI => ({
  id: review.id,
  user: review.user?.fullName || review.user?.userName || "Doc gia Tram Sach",
  avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
    review.user?.fullName || review.user?.userName || "Doc gia"
  )}&background=f3f4f6&color=111827`,
  rating: review.rating,
  date: new Date(review.createdAt).toLocaleDateString("vi-VN"),
  comment: review.comment || "Nguoi dung chua de lai nhan xet chi tiet.",
  verified: true,
  helpful: 0,
});

export const getBookDetailById = async (id: string): Promise<BookDetailUI> => {
  const res = await api.get(`/books/${id}`);
  const book = res.data.data as BackendBookDetail;

  const imageUrls =
    book.images?.map((image) => image.url).filter(Boolean) ?? [];
  const images =
    imageUrls.length > 0
      ? imageUrls
      : [`${FALLBACK_BOOK_IMAGE}&random=${book.id}`];
  const reviews = (book.reviews ?? []).map(mapReview);

  return {
    id: book.id,
    title: book.title,
    author: book.author,
    price: formatPrice(book.price),
    originalPrice: formatPrice(book.originalPrice ?? book.price),
    discount: formatDiscount(book.discount),
    rating: Number(book.rating ?? 0),
    image: images[0],
    description: book.description || "Noi dung sach dang duoc cap nhat.",
    stock: Number(book.stock ?? 0),
    translator: book.translator || undefined,
    publisher: book.publisher || undefined,
    publishYear: book.publishYear ? String(book.publishYear) : undefined,
    pages: book.pages ?? undefined,
    dimensions: book.dimensions || undefined,
    weight: book.weight || undefined,
    format: book.format || undefined,
    language: book.language || undefined,
    totalReviews: Number(book.totalReviews ?? reviews.length),
    totalRatings: Number(book.totalReviews ?? reviews.length),
    sold: 0,
    categoryName: book.category?.name || "Sach",
    images,
    highlights:
      book.highlights && book.highlights.length > 0
        ? book.highlights
        : [
            "Thong tin noi bat dang duoc cap nhat",
            "San pham duoc dong bo tu he thong sach",
          ],
    reviews,
  };
};
