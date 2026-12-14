export type CategoryId =
  | "upvc-pipes-fittings"
  | "cpvc-pipes-fittings"
  | "swr-systems"
  | "hdpe-pipes"
  | "agricultural-pipes-fittings"
  | "brass-fittings";

export interface ProductCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  image: string;
  standards: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  shortDescription: string;
  description: string;
  image: string;
  demoPrice: number;
  unitLabel: string;
  demoAvailability: "In Stock (Demo)" | "Bulk Stock (Demo)" | "Made to Order (Demo)";
  featured?: boolean;
  standardRef?: string;
  specs: ProductSpecRow[];
  sizeOptions?: string[];
}

export interface CartItem {
  productId: string;
  sku: string;
  slug: string;
  name: string;
  categoryName: string;
  image: string;
  demoPrice: number;
  unitLabel: string;
  selectedSize?: string;
  quantity: number;
}

export type PaymentMethodType = "upi" | "credit_card" | "debit_card" | "net_banking";

export interface CustomerDetails {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface OrderTotals {
  subtotal: number;
  gstRate: number;
  gstAmount: number;
  shippingAmount: number;
  freeShippingThreshold: number;
  totalAmount: number;
  amountPaise: number;
}

export type PaymentStatusType = "success" | "failed" | "pending";

export interface OrderResultRecord {
  orderId: string;
  paymentId?: string;
  status: PaymentStatusType;
  mode: "demo" | "razorpay_test";
  verified?: boolean;
  paymentMethod: PaymentMethodType;
  customer: CustomerDetails;
  items: CartItem[];
  totals: OrderTotals;
  createdAt: string;
  failureReason?: string;
}
