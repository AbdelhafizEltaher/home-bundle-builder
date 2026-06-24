export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPrice(
  value: number,
  options?: { isMonthly?: boolean; isFree?: boolean },
): string {
  if (options?.isFree) return 'FREE'

  const formatted = formatCurrency(value)
  return options?.isMonthly ? `${formatted}/mo` : formatted
}

export function formatLineTotal(
  unitPrice: number,
  quantity: number,
  options?: { isMonthly?: boolean; isFree?: boolean },
): string {
  if (options?.isFree) return 'FREE'
  return formatPrice(unitPrice * quantity, options)
}
