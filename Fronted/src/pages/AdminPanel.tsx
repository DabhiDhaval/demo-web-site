import { useState, useEffect } from 'react';
import axiosInstance from '../utils/axiosInstance';
import { BarChart, Users, Package, Settings, Plus, Trash2, Edit, X, ShoppingCart } from 'lucide-react';

interface DashboardData {
  totalSales: number;
  salesChange: string;
  totalOrders: number;
  ordersChange: string;
  totalCustomers: number;
  customersChange: string;
  totalProducts: number;
}

interface Product {
  _id: string;
  name: string;
  price: number;
  stock: number;
  description: string;
  image: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface Order {
  _id: string;
  userId: { name: string; email: string } | string;
  items: Array<{ productId: { name: string }; quantity: number; price: number }>;
  totalAmount: number;
  status: string;
  shippingAddress: string;
  createdAt: string;
}

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showEditProduct, setShowEditProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', image: '', stock: '' });
  const [editProduct, setEditProduct] = useState<any>(null);
  const [saving, setSaving] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'dashboard') {
        const res = await axiosInstance.get<DashboardData>('/admin/dashboard');
        setDashboardData(res.data);
      } else if (activeTab === 'products') {
        const res = await axiosInstance.get<Product[]>('/products');
        setProducts(res.data);
      } else if (activeTab === 'users') {
        const res = await axiosInstance.get<User[]>('/admin/users');
        setUsers(res.data);
      } else if (activeTab === 'orders') {
        const res = await axiosInstance.get<Order[]>('/admin/orders');
        setOrders(res.data);
      }
    } catch (err: any) {
      const message = err.response?.data?.message || err.message || 'Failed to fetch data. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axiosInstance.post('/products', {
        name: newProduct.name,
        price: Number(newProduct.price),
        description: newProduct.description,
        image: newProduct.image,
        stock: Number(newProduct.stock),
      });
      setShowAddProduct(false);
      setNewProduct({ name: '', price: '', description: '', image: '', stock: '' });
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add product');
    } finally {
      setSaving(false);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditProduct(product);
    setShowEditProduct(true);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProduct) return;
    setSaving(true);
    try {
      await axiosInstance.put(`/products/${editProduct._id}`, {
        ...editProduct,
        price: Number(editProduct.price),
        stock: Number(editProduct.stock),
      });
      setShowEditProduct(false);
      setEditProduct(null);
      fetchData();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update product');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Delete this user?')) return;
    try {
      await axiosInstance.delete(`/admin/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
    } catch {
      setError('Failed to delete user');
    }
  };

  const handleOrderStatusChange = async (orderId: string, status: string) => {
    try {
      const res = await axiosInstance.put(`/admin/orders/${orderId}`, { status });
      setOrders(orders.map((o) => (o._id === orderId ? res.data : o)));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update order');
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm('Delete this order?')) return;
    try {
      await axiosInstance.delete(`/admin/orders/${orderId}`);
      setOrders(orders.filter((o) => o._id !== orderId));
    } catch {
      setError('Failed to delete order');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Delete this product?')) return;
    try {
      await axiosInstance.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch {
      setError('Failed to delete product');
    }
  };

  const renderContent = () => {
    if (loading) return <div className="text-[#B0B0B0] py-8 text-center">Loading...</div>;
    if (error)
      return (
        <div className="bg-[#2A1616] border border-[#4A2A2A] text-red-300 px-4 py-3 rounded-xl">
          {error}
          <button onClick={fetchData} className="ml-3 underline text-sm text-[#D4AF37]">
            Retry
          </button>
        </div>
      );

    if (activeTab === 'dashboard' && dashboardData) {
      return (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Total Sales', value: `$${dashboardData.totalSales.toLocaleString()}`, change: dashboardData.salesChange },
              { label: 'Total Orders', value: dashboardData.totalOrders, change: dashboardData.ordersChange },
              { label: 'Customers', value: dashboardData.totalCustomers, change: dashboardData.customersChange },
              { label: 'Products', value: dashboardData.totalProducts, change: 'Active listings' },
            ].map((stat) => (
              <div key={stat.label} className="luxury-card p-6">
                <h3 className="text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">{stat.label}</h3>
                <p className="text-3xl font-serif font-semibold text-[#D4AF37]">{stat.value}</p>
                <p className="text-xs text-[#777777] mt-2">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'products') {
      return (
        <div className="luxury-card overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b border-[#2A2A2A]">
            <h2 className="text-2xl font-serif font-semibold tracking-[0.06em]">Products ({products.length})</h2>
            <button
              onClick={() => setShowAddProduct(true)}
              className="flex items-center gap-2 bg-[#D4AF37] text-[#0F0F0F] px-4 py-2 rounded-full hover:bg-[#F1C40F] text-xs uppercase tracking-[0.12em] font-semibold"
            >
              <Plus className="h-4 w-4" /> Add Product
            </button>
          </div>
          {products.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#2A2A2A]">
                <thead className="bg-[#1A1A1A]">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Product</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Price</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Stock</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2A2A]">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-[#1A1A1A]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded" />
                          <span className="font-medium text-sm text-white">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#D4AF37]">${product.price.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className="text-xs px-2 py-1 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] text-[#B0B0B0]">
                          {product.stock}
                        </span>
                      </td>
                      <td className="py-3 px-4 space-x-2">
                        <button onClick={() => handleEditProduct(product)} className="text-[#D4AF37] hover:text-[#F1C40F]">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button onClick={() => handleDeleteProduct(product._id)} className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-6 text-[#B0B0B0]">No products in database.</p>
          )}
        </div>
      );
    }

    if (activeTab === 'users') {
      return (
        <div className="luxury-card overflow-hidden">
          <div className="p-6 border-b border-[#2A2A2A]">
            <h2 className="text-2xl font-serif font-semibold tracking-[0.06em]">Users ({users.length})</h2>
          </div>
          {users.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#2A2A2A]">
                <thead className="bg-[#1A1A1A]">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Name</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Email</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Role</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2A2A]">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-[#1A1A1A]">
                      <td className="py-3 px-4 text-sm text-white">{user.name || '-'}</td>
                      <td className="py-3 px-4 text-sm text-[#B0B0B0]">{user.email}</td>
                      <td className="py-3 px-4">
                        <span className="text-xs px-2 py-1 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] text-[#D4AF37] capitalize">
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button onClick={() => handleDeleteUser(user._id)} className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-6 text-[#B0B0B0]">No users found.</p>
          )}
        </div>
      );
    }

    if (activeTab === 'orders') {
      return (
        <div className="luxury-card overflow-hidden">
          <div className="p-6 border-b border-[#2A2A2A]">
            <h2 className="text-2xl font-serif font-semibold tracking-[0.06em]">Orders ({orders.length})</h2>
          </div>
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#2A2A2A]">
                <thead className="bg-[#1A1A1A]">
                  <tr>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Order ID</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Customer</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Items</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Total</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Date</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#B0B0B0]">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2A2A2A]">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-[#1A1A1A]">
                      <td className="py-3 px-4 text-sm font-medium text-[#D4AF37]">{order._id.slice(-8)}</td>
                      <td className="py-3 px-4 text-sm text-[#B0B0B0]">
                        {typeof order.userId === 'string' ? order.userId : `${order.userId.name} (${order.userId.email})`}
                      </td>
                      <td className="py-3 px-4 text-sm text-white">{order.items.length} item(s)</td>
                      <td className="py-3 px-4 text-sm font-semibold text-[#D4AF37]">${order.totalAmount.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <select
                          value={order.status}
                          onChange={(e) => handleOrderStatusChange(order._id, e.target.value)}
                          className="text-xs px-2 py-1 rounded bg-[#1A1A1A] border border-[#2A2A2A] text-white"
                        >
                          <option value="pending">pending</option>
                          <option value="completed">completed</option>
                          <option value="shipped">shipped</option>
                          <option value="delivered">delivered</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#B0B0B0]">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="py-3 px-4">
                        <button onClick={() => handleDeleteOrder(order._id)} className="text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="p-6 text-[#B0B0B0]">No orders found.</p>
          )}
        </div>
      );
    }

    if (activeTab === 'settings') {
      return (
        <div className="luxury-card p-6">
          <h2 className="text-2xl font-serif font-semibold mb-6 tracking-[0.06em]">Store Settings</h2>
          <div className="max-w-lg space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Store Name</label>
              <input type="text" defaultValue="Shiv Gems" className="luxury-input" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Contact Email</label>
              <input type="email" defaultValue="info@shivgems.com" className="luxury-input" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Currency</label>
              <select className="luxury-input">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
                <option>INR (₹)</option>
              </select>
            </div>
            <button className="luxury-button">Save Changes</button>
          </div>
        </div>
      );
    }

    return null;
  };

  const ProductModal = ({
    title,
    onClose,
    onSubmit,
    values,
    onChange,
    submitLabel,
  }: {
    title: string;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    values: any;
    onChange: (value: any) => void;
    submitLabel: string;
  }) => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="luxury-card p-6 w-full max-w-lg">
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-2xl font-serif font-semibold tracking-[0.06em]">{title}</h3>
          <button onClick={onClose} className="text-[#B0B0B0] hover:text-[#D4AF37]">
            <X className="h-5 w-5" />
          </button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Name</label>
            <input
              type="text"
              required
              value={values.name}
              onChange={(e) => onChange({ ...values, name: e.target.value })}
              className="luxury-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Price</label>
              <input
                type="number"
                required
                min="0"
                value={values.price}
                onChange={(e) => onChange({ ...values, price: e.target.value })}
                className="luxury-input"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Stock</label>
              <input
                type="number"
                required
                min="0"
                value={values.stock}
                onChange={(e) => onChange({ ...values, stock: e.target.value })}
                className="luxury-input"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Description</label>
            <textarea
              required
              rows={3}
              value={values.description}
              onChange={(e) => onChange({ ...values, description: e.target.value })}
              className="luxury-input resize-none"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#B0B0B0] mb-2">Image URL</label>
            <input
              type="url"
              required
              value={values.image}
              onChange={(e) => onChange({ ...values, image: e.target.value })}
              className="luxury-input"
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-[#D4AF37] text-[#0F0F0F] py-2 rounded-full hover:bg-[#F1C40F] disabled:opacity-50 text-xs uppercase tracking-[0.12em] font-semibold"
            >
              {saving ? 'Saving...' : submitLabel}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-[#2A2A2A] py-2 rounded-full hover:border-[#D4AF37] text-xs uppercase tracking-[0.12em]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white">
      {showAddProduct && (
        <ProductModal
          title="Add New Product"
          onClose={() => setShowAddProduct(false)}
          onSubmit={handleAddProduct}
          values={newProduct}
          onChange={setNewProduct}
          submitLabel="Add Product"
        />
      )}

      {showEditProduct && editProduct && (
        <ProductModal
          title="Edit Product"
          onClose={() => {
            setShowEditProduct(false);
            setEditProduct(null);
          }}
          onSubmit={handleSaveEdit}
          values={editProduct}
          onChange={setEditProduct}
          submitLabel="Save Changes"
        />
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="font-serif text-5xl font-semibold tracking-[0.08em] mb-8">Admin Dashboard</h1>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-64 luxury-card h-fit">
            <nav className="p-4">
              <ul className="space-y-1">
                {[
                  { key: 'dashboard', icon: BarChart, label: 'Dashboard' },
                  { key: 'products', icon: Package, label: 'Products' },
                  { key: 'orders', icon: ShoppingCart, label: 'Orders' },
                  { key: 'users', icon: Users, label: 'Users' },
                  { key: 'settings', icon: Settings, label: 'Settings' },
                ].map(({ key, icon: Icon, label }) => (
                  <li key={key}>
                    <button
                      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-full text-sm transition-colors ${
                        activeTab === key
                          ? 'bg-[#D4AF37] text-[#0F0F0F] font-semibold'
                          : 'text-[#B0B0B0] hover:bg-[#1A1A1A]'
                      }`}
                      onClick={() => setActiveTab(key)}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex-1">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
