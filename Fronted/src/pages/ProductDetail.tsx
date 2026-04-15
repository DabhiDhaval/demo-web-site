import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Check, ArrowLeft, ShieldCheck, Truck, Star } from 'lucide-react';
import mockApi from '../utils/mockApi';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState(false);

  const { addToCart } = useCart();

  useEffect(() => {
    mockApi
      .get<Product>(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      });
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2200);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[70vh] bg-[#0F0F0F]">
        <div className="w-8 h-8 border-4 border-[#2A2A2A] border-t-[#D4AF37] rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="bg-[#0F0F0F] min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center space-x-2 text-sm uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors mb-8 group"
        >
          <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>Back to Collection</span>
        </Link>

        <div className="bg-[#1A1A1A] rounded-[2.5rem] border border-[#2A2A2A] overflow-hidden shadow-[0_25px_55px_rgba(0,0,0,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-square lg:aspect-auto lg:h-[780px] overflow-hidden bg-[#111111] p-8 lg:p-14 flex items-center justify-center border-r border-[#2A2A2A]">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            <div className="p-8 lg:p-14 flex flex-col justify-center">
              <div className="flex items-center mb-6">
                <div className="flex space-x-1 text-[#D4AF37]">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-[#B0B0B0] text-sm ml-2">(12 Reviews)</span>
              </div>

              <h1 className="font-serif text-4xl lg:text-5xl font-semibold tracking-[0.07em] text-white mb-4">
                {product.name}
              </h1>

              <p className="text-3xl font-semibold text-[#D4AF37] tracking-[0.05em] mb-8">
                ${product.price.toLocaleString()}
              </p>

              <div className="text-[#B0B0B0] leading-relaxed mb-10 space-y-4">
                <p>{product.description}</p>
                <p>
                  Meticulously crafted to emphasize clarity and brilliance. Each diamond undergoes
                  strict inspection by our master gemologists to ensure exceptional fire and luxury
                  presentation.
                </p>
              </div>

              <div className="space-y-6 mb-12">
                <div className="flex items-center justify-between border-y border-[#2A2A2A] py-4">
                  <span className="text-sm uppercase tracking-[0.1em] font-semibold text-[#B0B0B0]">Availability</span>
                  <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-[#D4AF37]' : 'text-red-400'}`}>
                    {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-4">
                  <span className="text-sm uppercase tracking-[0.1em] font-semibold text-[#B0B0B0]">Material</span>
                  <span className="text-sm font-medium text-white">18k Gold, Diamond</span>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`w-full py-5 rounded-full flex justify-center items-center space-x-3 font-semibold text-sm uppercase tracking-[0.14em] transition-all duration-300 transform ${
                  addedToCart
                    ? 'bg-[#F1C40F] text-[#0F0F0F]'
                    : product.stock > 0
                    ? 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F] hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(241,196,15,0.35)]'
                    : 'bg-[#2A2A2A] text-[#777777] cursor-not-allowed'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="h-5 w-5" /> <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" /> <span>Add to Bag</span>
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-[#2A2A2A]">
                <div className="flex items-center space-x-3 text-[#B0B0B0]">
                  <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium">Lifetime Warranty</span>
                </div>
                <div className="flex items-center space-x-3 text-[#B0B0B0]">
                  <Truck className="h-5 w-5 text-[#D4AF37] shrink-0" />
                  <span className="text-sm font-medium">Free Secure Shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
