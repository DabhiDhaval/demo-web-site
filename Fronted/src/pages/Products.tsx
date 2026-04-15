import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Check, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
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

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    mockApi
      .get<Product[]>('/products')
      .then((res) => {
        setProducts(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ id: product._id, name: product.name, price: product.price, quantity: 1, image: product.image });
    setAddedProductId(product._id);
    setTimeout(() => setAddedProductId(null), 1800);
  };

  return (
    <div className="bg-[#0F0F0F] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 luxury-fade opacity-100">
          <div className="mb-6 md:mb-0">
            <p className="luxury-subtitle mb-2">The Collections</p>
            <h1 className="font-serif text-5xl font-semibold tracking-[0.08em] text-white">Fine Jewelry</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6F6F6F] group-focus-within:text-[#D4AF37] transition-colors" />
              <input
                type="text"
                placeholder="Search collection"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-11 pr-4 py-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-full text-sm text-white placeholder:text-[#6F6F6F] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/30 w-full md:w-72 transition-all"
              />
            </div>
            <button className="bg-[#1A1A1A] p-3 rounded-full border border-[#2A2A2A] hover:border-[#D4AF37] transition-colors text-[#D4AF37]">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto space-x-3 mb-10 pb-2">
          {['All Jewels', 'Rings', 'Necklaces', 'Bracelets', 'Earrings'].map((cat, idx) => (
            <button
              key={cat}
              className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.12em] font-semibold whitespace-nowrap transition-colors ${
                idx === 0
                  ? 'bg-[#D4AF37] text-[#0F0F0F]'
                  : 'bg-[#1A1A1A] text-[#B0B0B0] border border-[#2A2A2A] hover:border-[#D4AF37] hover:text-[#D4AF37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-[#2A2A2A] border-t-[#D4AF37] rounded-full animate-spin" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 luxury-card">
            <p className="text-xl text-[#B0B0B0]">No pieces found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map((product, idx) => (
              <Link
                to={`/products/${product._id}`}
                key={product._id}
                className="group relative overflow-hidden rounded-[16px] bg-[#0F0F0F] border border-[#2A2A2A] hover:border-[#D4AF37] hover:shadow-[0_4px_30px_rgba(212,175,55,0.15)] transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${(idx % 10) * 0.05}s` }}
              >
                <div className="relative h-[300px] w-full overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Subtle black gradient at bottom for text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Add to Cart Overlay Box - Centered Floating */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.stock === 0}
                      className={`px-6 py-2.5 rounded-full flex justify-center items-center space-x-2 text-xs uppercase tracking-[0.12em] font-semibold transition-all ${
                        addedProductId === product._id
                          ? 'bg-[#F1C40F] text-[#0F0F0F]'
                          : product.stock > 0
                          ? 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F]'
                          : 'bg-black/65 text-white cursor-not-allowed'
                      }`}
                    >
                      {addedProductId === product._id ? (
                        <>
                          <Check className="h-4 w-4" /> <span>Added</span>
                        </>
                      ) : product.stock > 0 ? (
                        <>
                          <ShoppingCart className="h-4 w-4" /> <span>Quick Add</span>
                        </>
                      ) : (
                        <span>Out of Stock</span>
                      )}
                    </button>
                  </div>

                  {/* Move Text on top of image, position bottom-left */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="font-serif font-semibold tracking-[0.06em] text-white text-xl mb-1 line-clamp-1 group-hover:text-[#D4AF37] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[#B0B0B0] text-sm line-clamp-1 mb-2 hidden">{product.description}</p>
                    <p className="text-lg font-semibold text-[#D4AF37] tracking-[0.05em]">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
