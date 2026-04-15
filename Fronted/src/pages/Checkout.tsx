import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Shield, Lock } from 'lucide-react';
import mockApi from '../utils/mockApi';

const Checkout = () => {
  const { cart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    phone: '',
    paymentMethod: 'Credit Card',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (cart.length === 0) {
      setError('Your cart is empty');
      return;
    }

    if (!isAuthenticated) {
      setError('Please log in or create an account to securely checkout.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        items: cart.map((item) => ({
          product: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        shippingAddress: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
        totalAmount,
        paymentMethod: formData.paymentMethod,
      };

      await mockApi.post('/orders', orderPayload);
      setSuccess(true);
      clearCart();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#0F0F0F] px-4">
        <div className="luxury-card p-12 text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-10 w-10 text-[#D4AF37]" />
          </div>
          <h2 className="font-serif text-4xl font-semibold text-white mb-4 tracking-[0.06em]">Order Confirmed</h2>
          <p className="luxury-text leading-relaxed mb-8">
            Thank you for your purchase. Your order has been received and will be prepared for
            insured luxury delivery.
          </p>
          <button onClick={() => navigate('/')} className="luxury-button w-full">
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0F0F0F] min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-[#D4AF37] mb-4">
            <Lock className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">Secure Checkout</span>
          </div>
          <h1 className="font-serif text-5xl font-semibold tracking-[0.08em] text-white">Complete Order</h1>
        </div>

        {error && (
          <div className="bg-[#2A1616] text-red-300 p-4 rounded-2xl mb-8 text-center text-sm border border-[#4A2A2A]">
            {error}
          </div>
        )}

        <div className="luxury-card overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <h3 className="text-2xl font-serif font-semibold text-white mb-8 pb-4 border-b border-[#2A2A2A] tracking-[0.06em]">
              Shipping Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="luxury-input"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Address</label>
                <input
                  type="text"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="luxury-input"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">City</label>
                <input
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="luxury-input"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Postal Code</label>
                <input
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="luxury-input"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Phone Number</label>
                <input
                  type="text"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="luxury-input"
                />
              </div>
            </div>

            <h3 className="text-2xl font-serif font-semibold text-white mb-6 pb-4 border-b border-[#2A2A2A] tracking-[0.06em]">
              Payment Option
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {['Credit Card', 'Bank Transfer'].map((method) => (
                <label
                  key={method}
                  className={`cursor-pointer rounded-2xl border p-4 flex items-center justify-center transition-all ${
                    formData.paymentMethod === method
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]'
                      : 'border-[#2A2A2A] bg-[#1A1A1A] text-[#B0B0B0] hover:border-[#D4AF37]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={formData.paymentMethod === method}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="sr-only"
                  />
                  <span className="font-semibold text-xs uppercase tracking-[0.12em]">{method}</span>
                </label>
              ))}
            </div>

            <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-6 rounded-2xl mb-10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#B0B0B0]">Subtotal ({cart.length} items)</span>
                <span className="font-medium text-white">${totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-[#B0B0B0]">Insured Shipping</span>
                <span className="text-[#D4AF37] font-medium">Free</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-[#2A2A2A]">
                <span className="font-bold text-white text-lg">Total</span>
                <span className="font-bold text-[#D4AF37] text-2xl">${totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || cart.length === 0}
              className={`w-full py-4 rounded-full font-semibold text-xs uppercase tracking-[0.12em] transition-all ${
                loading || cart.length === 0
                  ? 'bg-[#2A2A2A] text-[#777777] cursor-not-allowed'
                  : 'bg-[#D4AF37] text-[#0F0F0F] hover:bg-[#F1C40F] hover:shadow-[0_0_28px_rgba(241,196,15,0.35)]'
              }`}
            >
              {loading ? 'Processing Securely...' : 'Place Order'}
            </button>
            <div className="mt-6 flex justify-center items-center text-xs text-[#B0B0B0] space-x-1">
              <Shield className="h-3 w-3" />
              <span>256-bit SSL Encrypted Secure Checkout</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
