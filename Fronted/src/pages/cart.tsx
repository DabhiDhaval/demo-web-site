import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#0F0F0F] px-4">
        <div className="w-24 h-24 bg-[#1A1A1A] rounded-full flex items-center justify-center mb-6 border border-[#2A2A2A]">
          <ShoppingBag className="h-10 w-10 text-[#D4AF37]" />
        </div>
        <h2 className="font-serif text-4xl font-semibold tracking-[0.08em] text-white mb-3">Your Bag Is Empty</h2>
        <p className="text-[#B0B0B0] mb-8 max-w-sm text-center">Explore our collection to find your next brilliant masterpiece.</p>
        <Link to="/products" className="luxury-button glow-gold">
          Discover Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#0F0F0F] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-5xl font-semibold tracking-[0.08em] text-white mb-12">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="hidden md:grid grid-cols-6 gap-4 border-b border-[#2A2A2A] pb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">
              <div className="col-span-3">Item</div>
              <div className="col-span-1 text-center">Price</div>
              <div className="col-span-1 text-center">Qty</div>
              <div className="col-span-1 text-right">Total</div>
            </div>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col md:grid md:grid-cols-6 gap-6 items-center luxury-card p-6 hover:border-[#D4AF37]"
              >
                <div className="col-span-3 flex items-center gap-6 w-full">
                  <div className="w-24 h-24 bg-[#111111] rounded-2xl overflow-hidden flex-shrink-0 border border-[#2A2A2A]">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-xl text-white mb-1 leading-tight">{item.name}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm text-[#B0B0B0] hover:text-[#D4AF37] flex items-center gap-1 transition-colors mt-2"
                    >
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>

                <div className="col-span-1 flex justify-between md:justify-center w-full">
                  <span className="md:hidden text-[#B0B0B0]">Price</span>
                  <span className="text-white font-medium">${item.price.toLocaleString()}</span>
                </div>

                <div className="col-span-1 flex justify-between md:justify-center w-full">
                  <span className="md:hidden text-[#B0B0B0]">Quantity</span>
                  <div className="flex items-center border border-[#2A2A2A] rounded-full bg-[#1A1A1A] px-3 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="text-[#B0B0B0] hover:text-[#D4AF37] p-1 transition-colors font-medium"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-medium text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="text-[#B0B0B0] hover:text-[#D4AF37] p-1 transition-colors font-medium"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="col-span-1 flex justify-between md:justify-end w-full">
                  <span className="md:hidden text-[#B0B0B0]">Total</span>
                  <span className="font-semibold text-lg text-[#D4AF37]">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}

            <div className="pt-6">
              <button
                onClick={clearCart}
                className="text-[#B0B0B0] hover:text-[#D4AF37] text-sm font-medium transition-colors border-b border-transparent hover:border-[#D4AF37] pb-1"
              >
                Clear entire bag
              </button>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="luxury-card p-8 sticky top-32">
              <h3 className="text-2xl font-serif font-semibold text-white mb-6 tracking-[0.06em]">Order Summary</h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-[#B0B0B0]">
                  <span>Subtotal</span>
                  <span className="font-medium text-white">${total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#B0B0B0]">
                  <span>Insured Shipping</span>
                  <span className="text-[#D4AF37] font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between text-[#B0B0B0]">
                  <span>Tax</span>
                  <span className="font-medium text-white">Calculated at checkout</span>
                </div>

                <div className="border-t border-[#2A2A2A] pt-4 flex justify-between">
                  <span className="text-lg font-bold text-white">Estimated Total</span>
                  <span className="text-2xl font-bold text-[#D4AF37]">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-[#D4AF37] text-[#0F0F0F] rounded-full py-4 font-semibold text-xs uppercase tracking-[0.12em] hover:bg-[#F1C40F] transition-all duration-300 transform hover:-translate-y-1 glow-gold flex items-center justify-center space-x-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <div className="mt-8 pt-6 border-t border-[#2A2A2A] flex items-start space-x-3 text-[#B0B0B0]">
                <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0" />
                <p className="text-xs leading-relaxed">
                  Every order is securely processed, fully insured during transit, and requires
                  signature upon delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
