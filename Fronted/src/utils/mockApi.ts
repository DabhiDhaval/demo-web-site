import { Product, User, Order, initialMockProducts, initialMockUsers, initialMockOrders, loadData, saveData } from '../data/mockData';

// Fetch all mock data from LocalStorage
let products = loadData<Product[]>('products', initialMockProducts);
let users = loadData<User[]>('users', initialMockUsers);
let orders = loadData<Order[]>('orders', initialMockOrders);

// Delay simulation
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

const syncData = () => {
  saveData('products', products);
  saveData('users', users);
  saveData('orders', orders);
};

// Fake Axios Response structure
const createResponse = (data: any, status = 200) => ({
  data,
  status,
  headers: { 'x-mock-data': 'true' }
});

const createError = (message: string, status = 400) => {
  const error: any = new Error(message);
  error.response = { data: { message }, status };
  return Promise.reject(error);
};

export const mockApi = {
  get: async <T = any>(url: string, config?: any): Promise<{ data: T; headers: any }> => {
    await delay(300);
    
    if (url === '/products') return createResponse(products);
    
    if (url.startsWith('/products/')) {
      const id = url.split('/')[2];
      const prod = products.find(p => p._id === id);
      if (prod) return createResponse(prod);
      return createError('Product not found', 404);
    }
    
    if (url === '/admin/dashboard') {
      return createResponse({
        totalProducts: products.length,
        totalUsers: users.length,
        totalOrders: orders.length,
        totalRevenue: orders.reduce((acc, order) => acc + order.totalPrice, 0)
      });
    }
    if (url === '/admin/users') return createResponse(users);
    if (url === '/admin/orders') return createResponse(orders);

    return createError('Not found', 404);
  },

  post: async <T = any>(url: string, body: any): Promise<{ data: T; headers: any }> => {
    await delay(400);

    // Authentication and User Mgmt
    if (url === '/login') {
      const { email, password } = body;
      const user = users.find(u => u.email === email && u.password === password);
      if (user) {
        return createResponse({
          token: "mock-jwt-token-" + Date.now(),
          user: { id: user._id, email: user.email, name: user.name, role: user.role }
        });
      }
      return createError('Invalid email or password', 401);
    }
    
    if (url === '/register') {
      const { name, email, password } = body;
      if (users.find(u => u.email === email)) return createError('User already exists', 400);
      
      const newUser: User = { _id: "u" + Date.now(), id: "u" + Date.now(), email, name, password, role: 'customer' };
      users.push(newUser);
      syncData();
      return createResponse({ message: 'User registered' });
    }

    // Orders
    if (url === '/orders') {
      // Create a mock order from payload
      const order: Order = {
        _id: "o" + Date.now(),
        // Just placeholder user if no context is supplied, ideally checkout sends order info
        user: users[1], 
        totalPrice: body.totalAmount || 0,
        status: 'Pending',
        createdAt: new Date().toISOString(),
        products: body.items || []
      };
      orders.push(order);
      syncData();
      return createResponse(order, 201);
    }

    // Products (Admin)
    if (url === '/products') {
      const newProduct: Product = { ...body, _id: "p" + Date.now() };
      products.push(newProduct);
      syncData();
      return createResponse(newProduct, 201);
    }

    if (url === '/cart') {
      // We just acknowledge it since local storage CartContext manages the actual state
      return createResponse({ message: 'Added to remote cart mock' });
    }

    return createError('Not found', 404);
  },

  put: async (url: string, body: any) => {
    await delay(300);

    if (url.startsWith('/products/')) {
      const id = url.split('/')[2];
      const index = products.findIndex(p => p._id === id);
      if (index >= 0) {
        products[index] = { ...products[index], ...body };
        syncData();
        return createResponse(products[index]);
      }
      return createError('Product not found', 404);
    }

    if (url.startsWith('/admin/orders/')) {
      const id = url.split('/')[3];
      const index = orders.findIndex(o => o._id === id);
      if (index >= 0) {
        orders[index] = { ...orders[index], status: body.status || orders[index].status };
        syncData();
        return createResponse(orders[index]);
      }
    }

    return createError('Not found', 404);
  },

  delete: async (url: string) => {
    await delay(300);

    if (url.startsWith('/products/')) {
      const id = url.split('/')[2];
      products = products.filter(p => p._id !== id);
      syncData();
      return createResponse({ message: 'Product deleted' });
    }

    if (url.startsWith('/admin/users/')) {
      const id = url.split('/')[3];
      users = users.filter(u => u._id !== id);
      syncData();
      return createResponse({ message: 'User deleted' });
    }

    if (url.startsWith('/admin/orders/')) {
      const id = url.split('/')[3];
      orders = orders.filter(o => o._id !== id);
      syncData();
      return createResponse({ message: 'Order deleted' });
    }

    return createError('Not found', 404);
  }
};

export default mockApi;
