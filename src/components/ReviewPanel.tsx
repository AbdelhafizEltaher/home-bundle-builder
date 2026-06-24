import type { CartLineItem, ReviewCategory } from '../types'
import bundleData from '../data/bundleData'
import { formatCurrency, formatLineTotal } from '../utils/pricing'
import { QuantityStepper } from './QuantityStepper'
import { ShieldIcon, TruckIcon } from './icons'

const categoryLabels: Record<ReviewCategory, string> = {
  cameras: 'Cameras',
  sensors: 'Sensors',
  accessories: 'Accessories',
  plan: 'Plan',
}

interface ReviewPanelProps {
  lineItems: CartLineItem[]
  subtotal: number
  compareAtTotal: number
  savings: number
  onQuantityChange: (key: string, nextQuantity: number) => void
  onCheckout: () => void
  onSave: () => void
  saveMessage?: string | null
}

export function ReviewPanel({
  lineItems,
  subtotal,
  compareAtTotal,
  savings,
  onQuantityChange,
  onCheckout,
  onSave,
  saveMessage,
}: ReviewPanelProps) {
  const grouped = (['cameras', 'sensors', 'accessories', 'plan'] as ReviewCategory[])
    .map((category) => ({
      category,
      items: lineItems.filter((item) => item.category === category),
    }))
    .filter((group) => group.items.length > 0)

  const { shipping, financingMonthly, guaranteeText, returnsText } = bundleData

  return (
    <aside className="overflow-hidden rounded-2xl bg-panel-blue shadow-panel max-[1100px]:static min-[1101px]:sticky min-[1101px]:top-6">
      <header className="px-6 pt-6 pb-4">
        <p className="text-[0.6875rem] font-bold tracking-widest text-gray-500 uppercase">
          Review
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">Your security system</h2>
        <p className="mt-2 text-sm leading-normal text-gray-600">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </header>

      <div className="flex flex-col">
        <div className="px-6 pb-4">
          {grouped.map(({ category, items }, index) => (
            <section key={category} className={index > 0 ? 'mt-4' : ''}>
              <h3 className="mb-2 text-[0.6875rem] font-bold tracking-widest text-gray-500 uppercase">
                {categoryLabels[category]}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {items.map((item) => (
                  <ReviewLineItem
                    key={item.key}
                    item={item}
                    onQuantityChange={onQuantityChange}
                  />
                ))}
              </ul>
            </section>
          ))}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-purple/12 pt-4 max-[480px]:flex-col max-[480px]:items-start">
            <div className="flex items-center gap-2">
              <TruckIcon className="size-[18px] text-gray-600" />
              <span className="text-[0.8125rem] font-semibold leading-snug">{shipping.name}</span>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-0.5">
              {shipping.compareAtPrice > shipping.price ? (
                <span className="text-[0.8125rem] whitespace-nowrap text-red-500 line-through">
                  {formatCurrency(shipping.compareAtPrice)}
                </span>
              ) : null}
              <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-blue">
                FREE
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-brand-purple/12 bg-white/45 px-6 py-5 pb-6 min-[821px]:grid-cols-2">
          <div className="flex flex-col gap-3 max-[820px]:items-center max-[820px]:text-center">
            <img
              src="/products/guarantee-badge.svg"
              alt=""
              className="size-24"
            />
            <p className="text-xs leading-snug text-gray-600">{returnsText}</p>
          </div>

          <div className="flex flex-col items-end gap-2 max-[820px]:items-stretch">
            <span className="rounded-full bg-brand-purple px-2.5 py-1 text-xs font-bold text-white">
              as low as {formatCurrency(financingMonthly)}/mo
            </span>

            <div className="flex flex-col items-end gap-0.5 max-[820px]:items-stretch">
              {compareAtTotal > subtotal ? (
                <span className="text-base whitespace-nowrap text-red-500 line-through">
                  {formatCurrency(compareAtTotal)}
                </span>
              ) : null}
              <span className="text-[2rem] leading-tight font-bold whitespace-nowrap text-brand-blue">
                {formatCurrency(subtotal)}
              </span>
            </div>

            {savings > 0 ? (
              <p className="text-[0.8125rem] font-semibold text-green-600 max-[820px]:text-center min-[821px]:text-right">
                Congrats! You&apos;re saving {formatCurrency(savings)} on your security bundle!
              </p>
            ) : null}

            <button
              type="button"
              className="mt-1 w-full rounded-full border-0 bg-brand-purple px-5 py-3.5 text-base font-bold text-white hover:bg-brand-purple-hover"
              onClick={onCheckout}
            >
              Checkout
            </button>

            <button
              type="button"
              className="border-0 bg-transparent p-0 text-[0.8125rem] text-gray-700 underline"
              onClick={onSave}
            >
              Save my system for later
            </button>

            {saveMessage ? (
              <p className="text-xs text-green-600 max-[820px]:text-center min-[821px]:text-right">
                {saveMessage}
              </p>
            ) : null}

            <p className="text-[0.6875rem] text-gray-500 max-[820px]:text-center min-[821px]:text-right">
              {guaranteeText}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}

interface ReviewLineItemProps {
  item: CartLineItem
  onQuantityChange: (key: string, nextQuantity: number) => void
}

function ReviewLineItem({ item, onQuantityChange }: ReviewLineItemProps) {
  const product = bundleData.products.find((entry) => entry.id === item.productId)
  const maxQty = product?.maxQty
  const minQty = product?.required ? 1 : 0

  return (
    <li className="flex items-start justify-between gap-3 max-[480px]:flex-col max-[480px]:gap-2">
      <div className="flex min-w-0 flex-1 gap-2.5">
        <img
          src={item.image}
          alt=""
          className="size-10 shrink-0 rounded-md bg-white object-contain"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-center gap-1.5">
            {item.category === 'plan' ? (
              <ShieldIcon className="size-4 shrink-0 text-brand-purple" />
            ) : null}
            <span className="text-[0.8125rem] leading-snug font-semibold">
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
          <span className="text-[0.8125rem] whitespace-nowrap text-red-500 line-through">
            {formatLineTotal(item.unitCompareAtPrice, item.quantity, {
              isMonthly: item.isMonthly,
            })}
          </span>
        ) : item.isFree && item.unitCompareAtPrice ? (
          <span className="text-[0.8125rem] whitespace-nowrap text-red-500 line-through">
            {formatLineTotal(item.unitCompareAtPrice, item.quantity)}
          </span>
        ) : null}
        <span className="text-[0.9375rem] font-bold whitespace-nowrap text-brand-blue">
          {formatLineTotal(item.unitPrice, item.quantity, {
            isMonthly: item.isMonthly,
            isFree: item.isFree,
          })}
        </span>
      </div>
    </li>
  )
}
