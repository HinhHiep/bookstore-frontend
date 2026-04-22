import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import {
  Award,
  BookOpen,
  ChevronLeft,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  Shield,
  ShoppingCart,
  Star,
  ThumbsUp,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getBookDetailById } from '../services/book-detail.service';
import { getBooks } from '../services/book.service';
import { BookDetailUI, BookUI } from '../types/book';

export function BookDetailPageDynamic() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const [book, setBook] = useState<BookDetailUI | null>(null);
  const [relatedBooks, setRelatedBooks] = useState<BookUI[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState<'description' | 'specifications' | 'reviews'>('description');
  const [isFavorite, setIsFavorite] = useState(false);
  const [mainImage, setMainImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setError('Khong tim thay id sach.');
      setIsLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError('');

        const [detail, books] = await Promise.all([
          getBookDetailById(id),
          getBooks(),
        ]);

        setBook(detail);
        setMainImage(detail.images[0] || detail.image);
        setRelatedBooks(books.filter((item) => item.id !== id).slice(0, 4));
      } catch (fetchError) {
        console.error('Loi khi lay chi tiet sach:', fetchError);
        setError('Khong the tai chi tiet sach. Vui long thu lai sau.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="rounded-2xl bg-white p-10 text-center shadow-lg">
            <h1 className="text-2xl font-bold text-gray-900">Dang tai chi tiet sach...</h1>
            <p className="mt-3 text-gray-600">He thong dang dong bo du lieu theo id sach ban chon.</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="rounded-2xl bg-white p-10 text-center shadow-lg">
            <h1 className="text-2xl font-bold text-gray-900">Khong tim thay sach</h1>
            <p className="mt-3 text-gray-600">{error || 'Du lieu sach khong ton tai hoac da bi xoa.'}</p>
            <button
              onClick={() => navigate('/')}
              className="mt-6 rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600"
            >
              Quay ve trang chu
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 transition-colors hover:text-orange-500"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm">
              Trang chu / {book.categoryName || 'Sach'} / {book.title}
            </span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid gap-8 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <div className="sticky top-4 rounded-2xl bg-white p-6 shadow-lg">
              <div className="relative mb-4 aspect-[3/4] overflow-hidden rounded-xl bg-gray-100">
                <img src={mainImage} alt={book.title} className="h-full w-full object-cover" />
                {book.discount !== '0%' && (
                  <div className="absolute right-4 top-4 rounded-full bg-red-500 px-4 py-2 text-lg font-bold text-white">
                    -{book.discount}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {book.images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    onClick={() => setMainImage(image)}
                    className={`aspect-[3/4] overflow-hidden rounded-lg border-2 transition-all ${
                      mainImage === image ? 'scale-95 border-orange-500' : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <img src={image} alt={`${book.title} ${index + 1}`} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 transition-all ${
                    isFavorite
                      ? 'border-red-500 bg-red-50 text-red-600'
                      : 'border-gray-200 text-gray-700 hover:border-red-300 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-600' : ''}`} />
                  <span className="font-medium">Yeu thich</span>
                </button>
                <button className="flex items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-700 transition-all hover:border-orange-300 hover:bg-orange-50">
                  <Share2 className="w-5 h-5" />
                  <span className="font-medium">Chia se</span>
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            <div className="mb-6 rounded-2xl bg-white p-8 shadow-lg">
              <h1 className="mb-2 text-3xl font-bold text-gray-900">{book.title}</h1>
              <div className="mb-4 flex flex-wrap items-center gap-3 sm:gap-4">
                <span className="text-gray-600">
                  Tac gia: <span className="cursor-pointer font-medium text-orange-600 hover:underline">{book.author}</span>
                </span>
                {book.publisher && (
                  <>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-600">NXB: {book.publisher}</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 border-b pb-6 sm:gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(book.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xl font-bold text-gray-900">{book.rating.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <MessageCircle className="w-5 h-5" />
                  <span>{book.totalReviews.toLocaleString()} danh gia</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <TrendingUp className="w-5 h-5" />
                  <span>Da ban {book.sold.toLocaleString()}</span>
                </div>
              </div>

              <div className="border-b py-6">
                <div className="mb-2 flex flex-wrap items-baseline gap-3 sm:gap-4">
                  <span className="text-4xl font-bold text-red-600">{book.price}</span>
                  {book.originalPrice && (
                    <span className="text-2xl text-gray-400 line-through">{book.originalPrice}</span>
                  )}
                  {book.discount !== '0%' && (
                    <span className="rounded-full bg-red-100 px-3 py-1 font-bold text-red-600">Tiet kiem {book.discount}</span>
                  )}
                </div>
                <p className="text-sm text-gray-600">Gia da bao gom VAT. Mien phi van chuyen cho don hang tu 200.000đ</p>
              </div>

              <div className="border-b py-6">
                <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <span className="font-medium text-gray-700">So luong:</span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-gray-300 transition-all hover:border-orange-500 hover:bg-orange-50"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-lg font-bold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-gray-300 transition-all hover:border-orange-500 hover:bg-orange-50"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-600">{book.stock} san pham co san</span>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <button
                    onClick={handleAddToCart}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 py-4 text-lg font-bold text-white transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    <ShoppingCart className="w-6 h-6" />
                    Thêm giỏ hàng
                  </button>
                  <button
                    onClick={() => {
                      handleAddToCart();
                      navigate('/checkout');
                    }}
                    className="flex-1 rounded-xl bg-gradient-to-r from-red-500 to-red-600 py-4 text-lg font-bold text-white transition-all hover:-translate-y-1 hover:shadow-xl"
                  >
                    Mua ngay
                  </button>
                </div>
              </div>

              <div className="py-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500">
                      <Truck className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Giao hàng  nhanh</div>
                      <div className="text-xs text-gray-600">2-3 ngay</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Hàng chính hãng</div>
                      <div className="text-xs text-gray-600">100% cam ket</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500">
                      <RotateCcw className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Đổi tả dễ dàng</div>
                      <div className="text-xs text-gray-600">Trong 7 ngày</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
              <div className="flex flex-col border-b sm:flex-row">
                {[
                  { id: 'description', label: 'Mô tả sản phẩm' },
                  { id: 'specifications', label: 'Thông số kỹ thuật' },
                  { id: 'reviews', label: `Đánh giá (${book.totalReviews})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedTab(tab.id as 'description' | 'specifications' | 'reviews')}
                    className={`flex-1 py-4 font-medium transition-all ${
                      selectedTab === tab.id
                        ? 'border-b-2 border-orange-600 bg-orange-50 text-orange-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-5 sm:p-8">
                {selectedTab === 'description' && (
                  <div>
                    <h3 className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-900">
                      <BookOpen className="w-6 h-6 text-orange-600" />
                      Giới thiệu sách
                    </h3>
                    <div className="mb-6 space-y-4">
                      {book.description.split('\n').filter(Boolean).map((para, index) => (
                        <p key={index} className="text-gray-700">
                          {para}
                        </p>
                      ))}
                    </div>

                    <h4 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                      <Award className="w-5 h-5 text-orange-600" />
                      Điểm nổi bật
                    </h4>
                    <ul className="space-y-2">
                      {book.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 text-gray-700">
                          <span className="mt-2 h-2 w-2 rounded-full bg-orange-500"></span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedTab === 'specifications' && (
                  <div>
                    <h3 className="mb-4 text-xl font-bold text-gray-900">Thông tin chi tiết</h3>
                    <table className="w-full">
                      <tbody>
                        {[
                          ['Tác giả', book.author],
                          ['Người dịch', book.translator || 'Đang cập nhật'],
                          ['Nhà xuất bản', book.publisher || 'Đang cập nhật'],
                          ['Năm xuất bản', book.publishYear || 'Đang cập nhật'],
                          ['Số trang', book.pages?.toString() || 'Đang cập nhật'],
                          ['Kích thước', book.dimensions || 'Đang cập nhật'],
                          ['Trọng lượng', book.weight || 'Đang cập nhật'],
                          ['Hình thức', book.format || 'Đang cập nhật'],
                          ['Ngôn ngữ', book.language || 'Đang cập nhật'],
                        ].map(([label, value], index) => (
                          <tr key={label} className={index % 2 === 1 ? 'bg-gray-50' : 'border-b'}>
                            <td className="w-1/3 py-3 font-medium text-gray-600">{label}</td>
                            <td className="py-3 text-gray-900">{value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {selectedTab === 'reviews' && (
                  <div>
                    <h3 className="mb-6 text-xl font-bold text-gray-900">Danh gia tu khach hang</h3>
                    {book.reviews.length === 0 ? (
                      <p className="text-gray-600">Chua co danh gia nao cho sach nay.</p>
                    ) : (
                      <div className="space-y-6">
                        {book.reviews.map((review) => (
                          <div key={review.id} className="border-b pb-6 last:border-b-0">
                            <div className="flex items-start gap-4">
                              {review.avatar ? (
                                <img src={review.avatar} alt={review.user} className="h-12 w-12 rounded-full object-cover" />
                              ) : (
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-sm font-bold text-gray-600">
                                  {review.user.slice(0, 1)}
                                </div>
                              )}
                              <div className="flex-1">
                                <div className="mb-2 flex items-center gap-2">
                                  <span className="font-medium text-gray-900">{review.user}</span>
                                  {review.verified && (
                                    <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">
                                      <Shield className="w-3 h-3" />
                                      Da mua hang
                                    </span>
                                  )}
                                </div>
                                <div className="mb-2 flex items-center gap-2">
                                  <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                      />
                                    ))}
                                  </div>
                                  <span className="text-sm text-gray-500">{review.date}</span>
                                </div>
                                <p className="mb-3 text-gray-700">{review.comment}</p>
                                <button className="flex items-center gap-1 text-sm text-gray-600 transition-colors hover:text-orange-600">
                                  <ThumbsUp className="w-4 h-4" />
                                  Huu ich ({review.helpful || 0})
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Sách liên quan</h2>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">
              {relatedBooks.map((relatedBook) => (
                <div
                  key={relatedBook.id}
                  className="cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
                  onClick={() => navigate(`/book/${relatedBook.id}`)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img src={relatedBook.image} alt={relatedBook.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 line-clamp-2 font-bold text-gray-900">{relatedBook.title}</h3>
                    <p className="mb-3 text-sm text-gray-600">{relatedBook.author}</p>
                    <div className="mb-3 flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < Math.floor(relatedBook.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-orange-500">{relatedBook.price}</span>
                      <span className="text-sm text-gray-400 line-through">{relatedBook.originalPrice}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
