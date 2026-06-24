import { MinusIcon, PlusIcon } from "@utils/icons";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  ariaLabel?: string;
  compact?: boolean;
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max,
  ariaLabel = "Quantity",
  compact = false,
}: QuantityStepperProps) {
  const atMin = value <= min;
  const atMax = max !== undefined && value >= max;

  const buttonSize = compact
    ? "w-[20px] h-[20px] rounded-[4px]"
    : "size-8 text-lg";
  const valueSize = compact ? "min-w-7 text-[0.8125rem]" : "min-w-8 text-sm";

  return (
    <div className="inline-flex items-center overflow-hidden">
      <button
        type="button"
        className={`${buttonSize} flex items-center justify-center border-0 bg-[#FFFFFF] leading-none text-[#575757] disabled:bg-[#F1F1F2] disabled:text-[#1f1f1f] disabled:border-2 disabled:border-[#CED6DE]`}
        aria-label={`Decrease ${ariaLabel}`}
        disabled={atMin}
        onClick={() => onChange(value - 1)}
      >
        <MinusIcon />
      </button>
      <span
        className={`${valueSize} px-2 text-center font-semibold text-[14px]`}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className={`${buttonSize} flex items-center justify-center border-0 bg-[#FFFFFF] leading-none text-[#575757] disabled:bg-[#F1F1F2] disabled:text-[#1f1f1f] disabled:border-2 disabled:border-[#CED6DE]`}
        aria-label={`Increase ${ariaLabel}`}
        disabled={atMax}
        onClick={() => onChange(value + 1)}
      >
        <PlusIcon />
      </button>
    </div>
  );
}
