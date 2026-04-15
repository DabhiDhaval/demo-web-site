import { ArrowRight, Quote, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useEffect, useRef, useState } from 'react';
import mockApi from '../utils/mockApi';
import manshiBanner from '../Img/manshi-baner.png';

const HERO_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1515562141207-7a8efdbdce81?auto=format&fit=crop&q=80&w=1600';
const CATEGORY_FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=700';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
}

const Home = () => {
  const { addToCart, cart } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    mockApi
      .get('/products')
      .then((res) => setFeaturedProducts(res.data.slice(0, 4)))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) =>
              prev.includes(entry.target.id) ? prev : [...prev, entry.target.id]
            );
          }
        });
      },
      { threshold: 0.15 }
    );

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({ ...product, quantity: 1, id: product._id });
  };

  const isInCart = (id: string) => cart.some((i) => i.id === id);

  const revealClass = (id: string) =>
    visibleSections.includes(id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8';

  return (
    <div className="bg-[#0F0F0F] text-white">
      <section
        className="relative min-h-[88vh] flex items-center overflow-hidden border-b border-[#2A2A2A]"
        ref={(el) => {
          sectionRefs.current.hero = el;
        }}
        id="hero"
      >
        <img
          src={manshiBanner}
          onError={(e) => {
            e.currentTarget.src = HERO_FALLBACK_IMAGE;
          }}
          className="absolute inset-0 h-full w-full object-cover"
          alt="Luxury diamond jewelry"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-noise opacity-70" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl transition-all duration-700 ease-out luxury-fade opacity-100">
            <p className="luxury-subtitle mb-6">Ultra Luxury Diamond House</p>
            <h1 className="luxury-title leading-[0.95] mb-7">
              Brilliant Masterpieces
              <br />
              Crafted In Gold And Light
            </h1>
            <p className="luxury-text text-lg md:text-xl max-w-2xl mb-10">
              Discover rare stones, precision-cut brilliance, and timeless silhouettes designed
              for the modern collector.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products" className="luxury-button glow-gold">
                Shop Now
              </Link>
              <Link to="/about" className="luxury-outline-button">
                Explore Maison
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className="luxury-section bg-[#1A1A1A] border-b border-[#2A2A2A]"
        ref={(el) => {
          sectionRefs.current.categories = el;
        }}
        id="categories"
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${revealClass('categories')}`}
        >
          <div className="text-center mb-14">
            <p className="luxury-subtitle mb-4">Collections</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em]">
              Shop By Category
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-7">
            {[
              {
                title: 'Rings',
                img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=700',
              },
              {
                title: 'Necklaces',
                img: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=700',
              },
              {
                title: 'Bracelets',
                img: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=700',
              },
              {
                title: 'Earrings',
                img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=700',
              },
            ].map((cat) => (
              <Link
                to="/products"
                key={cat.title}
                className="group relative overflow-hidden rounded-2xl border border-[#2A2A2A] aspect-[3/4]"
              >
                <img
                  src={cat.img}
                  onError={(e) => {
                    e.currentTarget.src = CATEGORY_FALLBACK_IMAGE;
                  }}
                  alt={cat.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-0 right-0 text-center">
                  <h3 className="font-serif text-xl md:text-2xl tracking-[0.08em] text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                    {cat.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="luxury-section bg-[#0F0F0F] border-b border-[#2A2A2A]"
        ref={(el) => {
          sectionRefs.current.products = el;
        }}
        id="products"
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-700 ease-out ${revealClass('products')}`}
        >
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="luxury-subtitle mb-3">Signature Selection</p>
              <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em]">
                Trending Pieces
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 text-sm uppercase tracking-[0.14em] font-semibold text-[#B0B0B0] hover:text-[#D4AF37] transition-colors duration-300"
            >
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {featuredProducts.map((product) => (
              <Link
                to={`/products/${product._id}`}
                key={product._id}
                className="group relative overflow-hidden rounded-[16px] bg-[#0F0F0F] border border-[#2A2A2A] hover:border-[#D4AF37] hover:shadow-[0_4px_30px_rgba(212,175,55,0.15)] transition-all duration-300"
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
                      className={`px-6 py-2.5 rounded-full text-xs uppercase tracking-[0.12em] font-semibold transition-all duration-300 ${
                        isInCart(product._id)
                          ? 'bg-[#2A2A2A] text-white'
                          : 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F]'
                      }`}
                    >
                      {isInCart(product._id) ? 'In Bag' : 'Quick Add'}
                    </button>
                  </div>

                  {/* Move Text on top of image, position bottom-left */}
                  <div className="absolute bottom-5 left-5 right-5 z-10 text-left transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="font-serif text-xl tracking-[0.05em] mb-1 line-clamp-1 group-hover:text-[#D4AF37] transition-colors duration-300 text-white font-semibold">
                      {product.name}
                    </h3>
                    <p className="text-[#D4AF37] text-lg font-semibold tracking-[0.06em]">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        className="luxury-section bg-[#1A1A1A] border-b border-[#2A2A2A]"
        ref={(el) => {
          sectionRefs.current.story = el;
        }}
        id="story"
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center transition-all duration-700 ease-out ${revealClass('story')}`}
        >
          <div className="rounded-3xl overflow-hidden border border-[#2A2A2A]">
            <img
              src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&q=80&w=1200"
              alt="Luxury craftsmanship"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <p className="luxury-subtitle mb-4">The Maison</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em] leading-tight mb-6">
              A Legacy Of
              <br />
              Precision Brilliance
            </h2>
            <p className="luxury-text text-lg mb-10">
              For over two decades, Shiv Gems has shaped ethically sourced diamonds into icons of
              timeless prestige. Every jewel is inspected, polished, and presented for exceptional
              light performance.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="luxury-card p-5">
                <h4 className="font-semibold text-[#D4AF37] uppercase tracking-[0.12em] text-sm mb-2">
                  Ethically Sourced
                </h4>
                <p className="luxury-text text-sm">100% conflict-free provenance and transparent sourcing.</p>
              </div>
              <div className="luxury-card p-5">
                <h4 className="font-semibold text-[#D4AF37] uppercase tracking-[0.12em] text-sm mb-2">
                  Certified Quality
                </h4>
                <p className="luxury-text text-sm">Every selected stone meets elite clarity standards.</p>
              </div>
            </div>
            <Link to="/about" className="luxury-outline-button">
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      <section className="luxury-section bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="luxury-subtitle mb-4">Client Voices</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold tracking-[0.08em]">
              Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                name: 'Eleanor V.',
                text: 'The princess cut ring is breathtaking. Every detail from finish to presentation felt extraordinary.',
              },
              {
                name: 'Michael T.',
                text: 'My custom engagement ring turned out flawless. A luxurious process from consultation to delivery.',
              },
              {
                name: 'Sophia R.',
                text: 'Unmatched craftsmanship and value. The quality rivals global luxury houses.',
              },
            ].map((review, idx) => (
              <article key={idx} className="luxury-card p-8 hover:border-[#D4AF37]">
                <Quote className="h-8 w-8 text-[#D4AF37]/35 mb-6" />
                <div className="flex gap-1 text-[#D4AF37] mb-5">
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <p className="luxury-text mb-6">"{review.text}"</p>
                <p className="text-sm uppercase tracking-[0.12em] font-semibold text-white">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
