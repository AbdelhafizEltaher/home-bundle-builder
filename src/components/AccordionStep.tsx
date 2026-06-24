import type { ActiveVariantMap, BuilderStep, Product, QuantityMap } from '@interfaces/types'
import bundleData from '@data/bundleData'
import {
  cartKey,
  countSelectedProductsInStep,
  getCardQuantity,
  getCardStepperQuantity,
} from '@utils/cart'
import { ProductCard } from './ProductCard'
import { ChevronDownIcon, ChevronUpIcon, StepIcon } from '@utils/icons'

interface AccordionStepProps {
  step: BuilderStep
  products: Product[]
  isOpen: boolean
  quantities: QuantityMap
  activeVariants: ActiveVariantMap
  onToggle: () => void
  onNext: () => void
  onSelectVariant: (productId: string, variantId: string) => void
  onQuantityChange: (key: string, nextQuantity: number) => void
  isLastStep: boolean
}

export function AccordionStep({
  step,
  products,
  isOpen,
  quantities,
  activeVariants,
  onToggle,
  onNext,
  onSelectVariant,
  onQuantityChange,
  isLastStep,
}: AccordionStepProps) {
  const selectedCount = countSelectedProductsInStep(
    bundleData,
    step.products,
    quantities,
  )

  return (
    <section className="border-b border-gray-200 last:border-b-0">
      <button
        type="button"
        className={`flex w-full items-center justify-between gap-4 border-0 bg-white px-4 py-5 text-left min-[821px]:px-6 ${
          isOpen ? 'border-b border-gray-200' : ''
        }`}
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <div className="flex flex-col gap-2">
          <span className="text-[0.6875rem] font-bold tracking-widest text-gray-500">
            STEP {step.stepNumber} OF 4
          </span>
          <div className="flex items-center gap-3">
            <StepIcon name={step.icon} className="size-6 shrink-0 text-[#6F7882]" />
            <h2 className="text-lg font-bold text-gray-900">{step.title}</h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isOpen ? (
            <span className="text-sm font-semibold text-brand-purple">
              {selectedCount} selected
            </span>
          ) : null}
          {isOpen ? (
            <ChevronUpIcon className="size-5 text-gray-600" />
          ) : (
            <ChevronDownIcon className="size-5 text-gray-600" />
          )}
        </div>
      </button>

      {isOpen ? (
        <div className="bg-panel-blue-light px-4 py-6 min-[821px]:px-6">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-2 transition-[grid-template-columns,gap] duration-300 ease-in-out">
            {products.map((product) => {
              const activeVariantId =
                activeVariants[product.id] ??
                product.defaultVariantId ??
                product.variants?.[0]?.id

              const cardQuantity = getCardQuantity(product, quantities)
              const stepperQuantity = getCardStepperQuantity(
                product,
                quantities,
                activeVariantId,
              )

              const quantityKey = activeVariantId
                ? cartKey(product.id, activeVariantId)
                : cartKey(product.id)

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  activeVariantId={activeVariantId}
                  quantity={stepperQuantity}
                  cardQuantity={cardQuantity}
                  onSelectVariant={(variantId) => onSelectVariant(product.id, variantId)}
                  onQuantityChange={(next) => onQuantityChange(quantityKey, next)}
                />
              )
            })}
          </div>

          {!isLastStep ? (
            <button
              type="button"
              className="mx-auto mt-6 block w-full max-w-[360px] rounded-full border-2 border-brand-purple bg-white px-6 py-3.5 text-[0.9375rem] font-bold text-brand-purple hover:bg-brand-purple-light"
              onClick={onNext}
            >
              Next: {step.nextLabel}
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
