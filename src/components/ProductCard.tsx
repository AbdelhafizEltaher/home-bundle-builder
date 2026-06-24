import type { Product } from '../types'
import { formatCurrency, formatPrice } from '../utils/pricing'
import { QuantityStepper } from './QuantityStepper'
import { VariantSelector } from './VariantSelector'

interface ProductCardProps {
  product: Product
  activeVariantId?: string
  quantity: number
  cardQuantity: number
  onSelectVariant: (variantId: string) => void
  onQuantityChange: (nextQuantity: number) => void
}

export function ProductCard({
  product,
  activeVariantId,
  quantity,
  cardQuantity,
  onSelectVariant,
  onQuantityChange,
}: ProductCardProps) {
  const isSelected = cardQuantity > 0
  const hasVariants = Boolean(product.variants?.length)
  const maxQty = product.maxQty

  const displayCompareAt = product.compareAtPrice
  const displayPrice = product.price
  const minQty = product.required ? 1 : 0

  return (
    <article
      className={`relative flex flex-col rounded-[10px] border-2 bg-white shadow-card transition-colors ${
        isSelected ? 'border-brand-purple' : 'border-gray-200'
      }`}
    >
      {product.badge ? (
        <span className="absolute top-3 left-3 z-1 rounded-full bg-brand-purple px-2.5 py-1 text-xs font-bold text-white">
          {product.badge}
        </span>
      ) : null}

      <div className="flex min-h-full gap-4 p-4 max-[820px]:flex-col max-[820px]:items-center max-[820px]:text-center min-[821px]:max-[1100px]:flex-col min-[821px]:max-[1100px]:items-center min-[821px]:max-[1100px]:text-center">
        <div className="flex w-[88px] shrink-0 items-center justify-center">
          <img src={product.image} alt="" className="size-[72px] object-contain" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2 max-[820px]:items-center min-[821px]:max-[1100px]:items-center">
          <h3 className="text-[0.9375rem] leading-snug font-bold">{product.name}</h3>
          <p className="text-[0.8125rem] leading-snug text-gray-600">{product.description}</p>
          <a
            className="text-[0.8125rem] font-semibold text-brand-blue no-underline"
            href={product.learnMoreUrl}
          >
            Learn More
          </a>

          {hasVariants && activeVariantId ? (
            <VariantSelector
              variants={product.variants!}
              activeVariantId={activeVariantId}
              onSelect={onSelectVariant}
            />
          ) : null}

          <div className="mt-auto flex w-full items-center justify-between gap-3 pt-1 max-[820px]:flex-col min-[821px]:max-[1100px]:flex-col">
            <QuantityStepper
              value={quantity}
              onChange={onQuantityChange}
              min={minQty}
              max={maxQty}
              ariaLabel={product.name}
            />

            <div className="flex flex-col items-end gap-0.5 max-[820px]:items-center min-[821px]:max-[1100px]:items-center">
              {displayCompareAt && displayCompareAt > displayPrice ? (
                <span className="text-[0.8125rem] whitespace-nowrap text-red-500 line-through">
                  {formatCurrency(displayCompareAt)}
                </span>
              ) : null}
              <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-blue">
                {formatPrice(displayPrice, {
                  isMonthly: product.isMonthly,
                  isFree: product.isFree,
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
