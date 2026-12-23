export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  rating: number;
  isNewArrival: boolean;
  slug: string;
  category: Category;
  categoryType: CategoryType;
  productVariants: ProductVariant[];
  resources: Resource[];
  createdAt: string;
  updatedAt: string;
}

export interface ProductVariant {
  id: string;
  color: string;
  size: string;
  stock: number;
  price: number;
}

export interface Resource {
  id: string;
  url: string;
  type: string;
}

export interface Category {
  id: string;
  name: string;
  code?: string;
  description?: string;
  categoryTypes: CategoryType[];
}

export interface CategoryType {
  id: string;
  name: string;
  code?: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: number;
  subTotal: number;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  phone?: string;
  role?: string;
  roles: string[];
  verified?: boolean;
}

export interface Order {
  id: string;
  orderDate: string;
  totalAmount: number;
  orderStatus: OrderStatus;
  paymentMethod: string;
  shipmentTrackingNumber: string;
  expectedDeliveryDate: string;
  orderItemList: OrderItem[];
  discount: number;
  address: Address;
}

export interface OrderItem {
  id: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  price: number;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber?: string;
  country?: string;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  user: User;
  product: Product;
  createdAt: string;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';

export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: number;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
