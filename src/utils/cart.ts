import type {
  ActiveVariantMap,
  BundleData,
  CartLineItem,
  CartTotals,
  Product,
  QuantityMap,
} from '@interfaces/types'

export function cartKey(productId: string, variantId?: string): string {
  return variantId ? `${productId}:${variantId}` : productId
}

export function parseCartKey(key: string): { productId: string; variantId?: string } {
  const [productId, variantId] = key.split(':')
  return { productId, variantId }
}

export function buildInitialQuantities(data: BundleData): QuantityMap {
  const quantities: QuantityMap = {}

  for (const product of data.products) {
    if (product.variants?.length) {
      for (const variant of product.variants) {
        if (variant.initialQty > 0) {
          quantities[cartKey(product.id, variant.id)] = variant.initialQty
        }
      }
    } else {
      const qty = product.initialQty ?? 0
      if (qty > 0) {
        quantities[cartKey(product.id)] = qty
      }
    }
  }

  return quantities
}

export function buildInitialActiveVariants(data: BundleData): ActiveVariantMap {
  const activeVariants: ActiveVariantMap = {}

  for (const product of data.products) {
    if (product.variants?.length) {
      activeVariants[product.id] =
        product.defaultVariantId ?? product.variants[0].id
    }
  }

  return activeVariants
}

export function getProductQuantity(
  quantities: QuantityMap,
  product: Product,
): number {
  if (product.variants?.length) {
    return product.variants.reduce(
      (sum, variant) => sum + (quantities[cartKey(product.id, variant.id)] ?? 0),
      0,
    )
  }

  return quantities[cartKey(product.id)] ?? 0
}

export function getVariantQuantity(
  quantities: QuantityMap,
  productId: string,
  variantId: string,
): number {
  return quantities[cartKey(productId, variantId)] ?? 0
}

export function countSelectedProductsInStep(
  data: BundleData,
  stepProductIds: string[],
  quantities: QuantityMap,
): number {
  return stepProductIds.filter((productId) => {
    const product = data.products.find((item) => item.id === productId)
    if (!product) return false
    return getProductQuantity(quantities, product) > 0
  }).length
}

export function buildCartLineItems(
  data: BundleData,
  quantities: QuantityMap,
): CartLineItem[] {
  const items: CartLineItem[] = []

  for (const product of data.products) {
    if (product.variants?.length) {
      for (const variant of product.variants) {
        const quantity = quantities[cartKey(product.id, variant.id)] ?? 0
        if (quantity <= 0) continue

        items.push({
          key: cartKey(product.id, variant.id),
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          name: product.name,
          image: product.image,
          category: product.category,
          quantity,
          unitPrice: product.price,
          unitCompareAtPrice: product.compareAtPrice,
          isMonthly: product.isMonthly,
          isFree: product.isFree,
        })
      }
      continue
    }

    const quantity = quantities[cartKey(product.id)] ?? 0
    if (quantity <= 0) continue

    items.push({
      key: cartKey(product.id),
      productId: product.id,
      name: product.required ? `${product.name} (Required)` : product.name,
      image: product.image,
      category: product.category,
      quantity,
      unitPrice: product.price,
      unitCompareAtPrice: product.compareAtPrice,
      isMonthly: product.isMonthly,
      isFree: product.isFree,
    })
  }

  return items
}

export function calculateTotals(
  data: BundleData,
  quantities: QuantityMap,
): CartTotals {
  const lineItems = buildCartLineItems(data, quantities)

  const productSubtotal = lineItems.reduce((sum, item) => {
    if (item.isFree) return sum
    return sum + item.unitPrice * item.quantity
  }, 0)

  const productCompareAt = lineItems.reduce((sum, item) => {
    if (item.isFree) return sum
    const compareAt = item.unitCompareAtPrice ?? item.unitPrice
    return sum + compareAt * item.quantity
  }, 0)

  const shippingPrice = data.shipping.price
  const shippingCompareAt = data.shipping.compareAtPrice

  const subtotal = productSubtotal + shippingPrice
  const compareAtTotal = productCompareAt + shippingCompareAt
  const savings = Math.max(compareAtTotal - subtotal, 0)

  return {
    subtotal,
    compareAtTotal,
    savings,
    lineItems,
  }
}

export function getCardQuantity(
  product: Product,
  quantities: QuantityMap,
): number {
  return getProductQuantity(quantities, product)
}

export function getCardStepperQuantity(
  product: Product,
  quantities: QuantityMap,
  activeVariantId?: string,
): number {
  if (product.variants?.length && activeVariantId) {
    return getVariantQuantity(quantities, product.id, activeVariantId)
  }

  return quantities[cartKey(product.id)] ?? 0
}

export function setQuantity(
  quantities: QuantityMap,
  key: string,
  nextQuantity: number,
): QuantityMap {
  const safeQuantity = Math.max(0, nextQuantity)

  if (safeQuantity === 0) {
    const next = { ...quantities }
    delete next[key]
    return next
  }

  return {
    ...quantities,
    [key]: safeQuantity,
  }
}
