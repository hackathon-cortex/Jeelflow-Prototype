export type CategoryId =
  | "upvc-pipes-fittings"
  | "cpvc-pipes-fittings"
  | "swr-systems"
  | "hdpe-pipes"
  | "agricultural-pipes-fittings"
  | "brass-ptmt-fittings"
  | "pumps-civil";

export interface ProductCategory {
  id: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  standards: string;
  sortOrder: number;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductVariantDTO {
  id: string;
  sku: string;
  sizeLabel: string;
  pressureClass: string | null;
  unitLabel: string;
  demoPrice: number;
  stockQty: number;
  bulkMinQty: number;
  bulkDiscountPct: number;
  sortOrder: number;
}

export interface ProductDTO {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  subBrand: string;
  shortDescription: string;
  description: string;
  image: string;
  standardRef: string | null;
  material: string | null;
  application: string | null;
  hsnCode: string;
  gstRate: number;
  featured: boolean;
  specs: ProductSpecRow[];
  variants: ProductVariantDTO[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  sku: string;
  slug: string;
  name: string;
  categoryId: string;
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
  discountAmount?: number;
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
  orderNumber?: string;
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
