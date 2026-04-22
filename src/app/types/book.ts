export interface BookUI {
  id: string;
  title: string;
  author: string;
  price: string;
  originalPrice: string;
  discount: string;
  rating: number;
  image: string;
}

export interface BookImageUI {
  id: string;
  url: string;
  isPrimary?: boolean;
}

export interface BookReviewUI {
  id: string;
  user: string;
  avatar?: string;
  rating: number;
  date: string;
  comment: string;
  verified?: boolean;
  helpful?: number;
}

export interface BookDetailUI extends BookUI {
  description: string;
  stock: number;
  translator?: string;
  publisher?: string;
  publishYear?: string;
  pages?: number;
  dimensions?: string;
  weight?: string;
  format?: string;
  language?: string;
  totalReviews: number;
  totalRatings: number;
  sold: number;
  categoryName?: string;
  images: string[];
  highlights: string[];
  reviews: BookReviewUI[];
}
