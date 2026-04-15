export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  stock: number;
}

export interface User {
  _id: string; // Wait, AuthContext uses id: string; but AdminPanel handles Users possibly with _id. We will use id for User in AuthContext and _id in backend admin
  id?: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
  password?: string;
}

export interface Order {
  _id: string;
  user: User;
  totalPrice: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  createdAt: string;
  products: { product: Product; quantity: number }[];
}

export const initialMockProducts: Product[] = [
  {
    _id: "p1",
    name: "Princess Cut Diamond Ring",
    price: 3999,
    description: "1.5 Carat Princess Cut Diamond",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    stock: 10,
  },
  {
    _id: "p2",
    name: "Oval Diamond Necklace",
    price: 2499,
    description: "1 Carat Oval Diamond Pendant",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    stock: 5,
  },
  {
    _id: "p3",
    name: "Diamond Tennis Bracelet",
    price: 5999,
    description: "3 Carat Total Weight",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxI846TVnKfmh4bI--MikC0O4vugjl_6cX0Q&s",
    stock: 8,
  },
  {
    _id: "p4",
    name: "Round Diamond Earrings",
    price: 1999,
    description: "0.5 Carat Round Diamonds, perfect for any occasion.",
    image: "https://lioridiamonds.com/cdn/shop/products/1-Studs_1024x1024.jpg?v=1672962751",
    stock: 15,
  },
  {
    _id: "p5",
    name: "Emerald Cut Diamond Ring",
    price: 4999,
    description: "2 Carat Emerald Cut Diamond",
    image: "https://cdn-media.glamira.com/media/product/newgeneration/view/1/sku/dalinda-r/diamond/diamond-Brillant_AAA/stone2/diamond-Brillant_AAA/alloycolour/red.jpg",
    stock: 7,
  },
  {
    _id: "p6",
    name: "Diamond Halo Ring",
    price: 3499,
    description: "1.2 Carat Center Diamond",
    image: "https://media.istockphoto.com/id/483048997/photo/three-stone-rings-on-black.jpg?s=612x612&w=0&k=20&c=meHNA6n_bk5eVO4cuGXnJYGxb2sF6PHnkKGUuWBMCH0=",
    stock: 9,
  },
  {
    _id: "p7",
    name: "Sapphire and Diamond Ring",
    price: 4499,
    description: "2 Carat Sapphire with Diamonds",
    image: "https://thumbs.dreamstime.com/b/ornate-gold-ring-blue-sapphire-diamond-accents-black-background-featuring-vibrant-its-center-surrounded-351639186.jpg",
    stock: 6,
  },
  {
    _id: "p8",
    name: "Gold Diamond Bracelet",
    price: 6999,
    description: "14K Gold with 2 Carat Diamonds",
    image: "https://priyaasi.com/cdn/shop/products/BA-PR-40343.CR.jpg?v=1716881116&width=1800",
    stock: 4,
  },
];

export const initialMockUsers: User[] = [
  {
    _id: "u1",
    id: "u1",
    email: "admin@shivgems.com",
    name: "Admin User",
    role: "admin",
    password: "password123"
  },
  {
    _id: "u2",
    id: "u2",
    email: "customer@gmail.com",
    name: "Customer One",
    role: "customer",
    password: "password123"
  }
];

export const initialMockOrders: Order[] = [
  {
    _id: "o1",
    user: initialMockUsers[1],
    totalPrice: 2499,
    status: "Pending",
    createdAt: new Date().toISOString(),
    products: [
      { product: initialMockProducts[1], quantity: 1 }
    ]
  }
];

export const loadData = <T>(key: string, initial: T): T => {
  try {
    const data = localStorage.getItem(`shivgems_mock_${key}`);
    return data ? JSON.parse(data) : initial;
  } catch {
    return initial;
  }
};

export const saveData = <T>(key: string, data: T) => {
  localStorage.setItem(`shivgems_mock_${key}`, JSON.stringify(data));
};
