export type UserRole = "customer" | "seller" | "admin";

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  productCount: number;
};

export type Seller = {
  id: string;
  name: string;
  slug: string;
  verified: boolean;
  rating: number;
  sales: number;
  responseRate: string;
  joined: string;
  location: string;
};

export type ProductImage = {
  id: string;
  type: "main" | "gallery" | "variant" | "thumbnail" | "zoom" | "lifestyle";
  url: string;
  alt: string;
};

export type ProductVariant = {
  id: string;
  label: string;
  value: string;
  stock: number;
  imageId?: string;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  categoryId: string;
  subcategory: string;
  sellerId: string;
  description: string;
  price: number;
  discountPrice: number;
  taxRate: number;
  stockQuantity: number;
  status: "approved" | "pending" | "draft";
  images: ProductImage[];
  variants: ProductVariant[];
  colors: string[];
  sizes: string[];
  specifications: Record<string, string>;
  weight: string;
  dimensions: string;
  warranty: string;
  returnEligible: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  createdAt: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type OrderStatus =
  | "Order placed"
  | "Payment pending"
  | "Payment success"
  | "Packed"
  | "Shipped"
  | "Out for delivery"
  | "Delivered"
  | "Cancelled"
  | "Return requested"
  | "Refund processing"
  | "Refunded";

export type Order = {
  id: string;
  customer: string;
  items: CartItem[];
  status: OrderStatus;
  total: number;
  date: string;
};
