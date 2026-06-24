interface QuantityStepperProps {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  ariaLabel?: string
  compact?: boolean
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max,
  ariaLabel = 'Quantity',
  compact = false,
}: QuantityStepperProps) {
  const atMin = value <= min
  const atMax = max !== undefined && value >= max

  const buttonSize = compact ? 'size-7 text-base' : 'size-8 text-lg'
  const valueSize = compact ? 'min-w-7 text-[0.8125rem]' : 'min-w-8 text-sm'

  return (
    <div className="inline-flex items-center overflow-hidden rounded-md border border-gray-300 bg-white">
      <button
        type="button"
        className={`${buttonSize} border-0 bg-gray-100 leading-none text-gray-700`}
        aria-label={`Decrease ${ariaLabel}`}
        disabled={atMin}
        onClick={() => onChange(value - 1)}
      >
        −
      </button>
      <span className={`${valueSize} px-2 text-center font-bold`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${buttonSize} border-0 bg-gray-100 leading-none text-gray-700`}
        aria-label={`Increase ${ariaLabel}`}
        disabled={atMax}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}
