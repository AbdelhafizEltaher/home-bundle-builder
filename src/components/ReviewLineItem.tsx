import type { CartLineItem } from '@interfaces/types'
import bundleData from '@data/bundleData'
import { formatLineTotal } from '@utils/pricing'
import { QuantityStepper } from '@components/QuantityStepper'
import { ShieldIcon } from '@utils/icons'

interface ReviewLineItemProps {
  item: CartLineItem
  onQuantityChange: (key: string, nextQuantity: number) => void
}

export function ReviewLineItem({ item, onQuantityChange }: ReviewLineItemProps) {
  const product = bundleData.products.find((entry) => entry.id === item.productId)
  const maxQty = product?.maxQty
  const minQty = product?.required ? 1 : 0

  return (
    <li className="flex items-start justify-between gap-3 max-[480px]:flex-col max-[480px]:gap-2">
      <div className="flex min-w-0 flex-1 items-end gap-2.5">
        <img
          src={item.image}
          alt=""
          className="h-[41px] w-[41px] shrink-0 rounded-[5px] bg-white object-contain"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            {item.category === 'plan' ? (
              <ShieldIcon className="size-4 shrink-0 text-brand-purple" />
            ) : null}
            <span className="text-[14px] leading-snug font-semibold">
              {item.variantLabel ? `${item.name} (${item.variantLabel})` : item.name}
            </span>
          </div>
          <QuantityStepper
            compact
            value={item.quantity}
            min={minQty}
            max={maxQty}
            ariaLabel={item.name}
            onChange={(next) => onQuantityChange(item.key, next)}
          />
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-0.5 max-[480px]:items-start max-[480px]:pl-[50px]">
        {item.unitCompareAtPrice &&
        item.unitCompareAtPrice > item.unitPrice &&
        !item.isFree ? (
          <span className="text-[14px] whitespace-nowrap text-[#6F7882] line-through">
            {formatLineTotal(item.unitCompareAtPrice, item.quantity, {
              isMonthly: item.isMonthly,
            })}
          </span>
        ) : item.isFree && item.unitCompareAtPrice ? (
          <span className="text-[14px] whitespace-nowrap text-[#6F7882] line-through">
            {formatLineTotal(item.unitCompareAtPrice, item.quantity)}
          </span>
        ) : null}
        <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-purple">
          {formatLineTotal(item.unitPrice, item.quantity, {
            isMonthly: item.isMonthly,
            isFree: item.isFree,
          })}
        </span>
      </div>
    </li>
  )
}
