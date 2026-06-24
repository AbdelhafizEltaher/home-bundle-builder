import type { Product } from '@interfaces/types'
import { formatCurrency, formatPrice } from '@utils/pricing'
import { QuantityStepper } from '@components/QuantityStepper'
import { VariantSelector } from '@components/VariantSelector'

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
      className={`relative flex flex-col rounded-[10px] border-2 bg-white shadow-card transition-[border-color,box-shadow,transform] duration-300 ease-in-out ${
        isSelected ? 'border-brand-purple' : 'border-gray-200'
      }`}
    >
      {product.badge ? (
        <span className="absolute top-3 left-3 z-1 rounded-full bg-brand-purple px-2.5 py-1 text-xs font-bold text-white">
          {product.badge}
        </span>
      ) : null}

      <div className="flex min-h-full flex-col items-center gap-4 p-4 text-center transition-all duration-300 ease-in-out min-[520px]:flex-row min-[520px]:items-start min-[520px]:text-left">
        <div className="flex w-[88px] shrink-0 items-center justify-center">
          <img src={product.image} alt="" className="size-[72px] object-contain" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-center gap-2 transition-all duration-300 ease-in-out min-[520px]:items-start">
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

          <div className="mt-auto flex w-full flex-col items-center justify-between gap-3 pt-1 transition-all duration-300 ease-in-out min-[520px]:flex-row">
            <QuantityStepper
              value={quantity}
              onChange={onQuantityChange}
              min={minQty}
              max={maxQty}
              ariaLabel={product.name}
            />

            <div className="flex flex-col items-center gap-0.5 min-[520px]:items-end">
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
