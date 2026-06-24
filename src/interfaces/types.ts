export type ReviewCategory = "cameras" | "sensors" | "accessories" | "plan";

export interface ProductVariant {
  id: string;
  label: string;
  swatchColor: string;
  initialQty: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: ReviewCategory;
  image: string;
  learnMoreUrl: string;
  badge?: string;
  price: number;
  compareAtPrice?: number;
  isMonthly?: boolean;
  isFree?: boolean;
  required?: boolean;
  maxQty?: number;
  initialQty?: number;
  variants?: ProductVariant[];
  defaultVariantId?: string;
}

export interface BuilderStep {
  id: string;
  stepNumber: number;
  title: string;
  icon: "camera" | "shield" | "sensor" | "grid";
  nextLabel: string;
  products: string[];
}

export interface ShippingOption {
  id: string;
  name: string;
  price: number;
  compareAtPrice: number;
  icon: "truck";
}

export interface PlanOption {
  id: string;
  firstName: string;
  lastName: string;
  price: number;
  compareAtPrice: number;
  icon: "shield";
  isFree: boolean;
}

export interface BundleData {
  steps: BuilderStep[];
  products: Product[];
  shipping: ShippingOption;
  financingMonthly: number;
  returnsText: string;
  plan: PlanOption;

}

export type QuantityMap = Record<string, number>;

export type ActiveVariantMap = Record<string, string>;

export interface PersistedConfiguration {
  quantities: QuantityMap;
  activeVariants: ActiveVariantMap;
  openStepId: string;
}

export interface CartLineItem {
  key: string;
  productId: string;
  variantId?: string;
  variantLabel?: string;
  name: string;
  image: string;
  category: ReviewCategory;
  quantity: number;
  unitPrice: number;
  unitCompareAtPrice?: number;
  isMonthly?: boolean;
  isFree?: boolean;
}

export interface CartTotals {
  subtotal: number;
  compareAtTotal: number;
  savings: number;
  lineItems: CartLineItem[];
}
