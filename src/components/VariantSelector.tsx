import type { ProductVariant } from '@interfaces/types'

interface VariantSelectorProps {
  variants: ProductVariant[]
  activeVariantId: string
  onSelect: (variantId: string) => void
}

export function VariantSelector({
  variants,
  activeVariantId,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 max-[820px]:justify-center" role="radiogroup" aria-label="Choose color">
      {variants.map((variant) => {
        const isActive = variant.id === activeVariantId

        return (
          <button
            key={variant.id}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={`inline-flex items-center gap-1.5 rounded-full border bg-white py-1 pr-2 pl-1 text-xs text-gray-700 ${
              isActive ? 'border-gray-900' : 'border-gray-300'
            }`}
            onClick={() => onSelect(variant.id)}
          >
            <span
              className="size-[18px] rounded-full border border-black/10"
              style={{ backgroundColor: variant.swatchColor }}
            />
            <span>{variant.label}</span>
          </button>
        )
      })}
    </div>
  )
}
