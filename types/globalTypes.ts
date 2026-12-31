export type User = {
  id: number;
  phoneNumber: string;
  name: string;
  lastName: string;
};

export type Product = {
  id: number;
  name: string;
  price: number;
  discount: number;
  weight: number;
  description: string;
  quantity: number;
  reservedQuantity?: number;
  availableQuantity?: number;
  averageRating?: number;
  images: string[];
  point: number;
  createdAt: string;
  updatedAt: string;
  badges: Badge[];
  prName: string;
  enName: string;
  slug: string;
  variants?: ProductVariant[];
  categories?: Array<Pick<Category, "id" | "name" | "slug" | "level"> & { isPrimary?: boolean }>;
  isActive?: boolean;
};

export type Badge = {
  id: number;
  title: string;
  icon: string;
  createdAt: string;
  updatedAt: string;
};

export type CartType = {
  id: number;
  userId: number;
  price: number;
  deliveryCost: DeliveryCost;
  createdAt: string;
  updatedAt: string;
  profitFromDiscount: number;
  discountPrice: number;
  couponCode?: string | null;
  couponAmount?: number | null;
  cartItems: CartItemType[];
};

export type AnonCartType = {
  [P in keyof CartType as Exclude<P, "userId">]: P extends "id"
    ? string
    : CartType[P];
};

export type CartItemType = {
  id: number;
  quantity: number;
  productId: number;
  cartId: number;
  product: Product;
  itemPrice: number;
  variantId?: number | null;
  variant?: ProductVariant | null;
};

export type Address = {
  id: number;
  address: string;
  street: string;
  city: string;
  province: string;
  plate: string;
  floor: string;
  zipCode: string;
  isDefault: boolean;
  receiverName: string;
  receiverLastName: string;
  receiverPhoneNumber: string;
  userId: number;
};

export type Order = {
  id: number;
  totalAmount: number;
  status: string;
  profitFromDiscount: number;
  couponCode?: string | null;
  couponAmount?: number | null;
  createdAt: string;
  updatedAt: string;
  deliveryAmount: number;
  orderItem: OrderItem[];
};

export type OrderItem = {
  product: Product;
  id: number;
  quantity: number;
  itemPrice: number;
  productId: number;
  variantId?: number | null;
};

export enum OrderStatus {
  PROCESSING = "processing",
  DELIVERED = "delivered",
  RETURNED = "returned",
  CANCELLED = "cancelled",
}

export type DeliveryCost = {
  id: number;
  cost: number;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  isParent: boolean;
  parentImage: string;
  parentBanner: string;
  image: string | null;
  color: string | null;
  icon: string | null;
  parentId: number | null;
  level: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type Brand = {
  id: number;
  name: string;
  engName: string;
  slug: string;
};

export type ProductVariant = {
  id: number;
  title: string;
  sku: string | null;
  barcode: string | null;
  options: Record<string, string>;
  price: number;
  sellingPrice: number;
  discountPercent: number;
  stock: number;
  reservedQuantity: number;
  isUnlimitedStock: boolean;
  weight: number;
  images: string[] | null;
  isDefault: boolean;
  isActive: boolean;
};

export type Comment = {
  id: number;
  body: string;
  image: string;
  rating: number;
  user: User;
  createdAt: string;
  updatedAt: string;
};
