// Prices are peso numbers. This is the only place that turns one into text
// such as "PHP 1,150.00": a comma for thousands and two decimals.
// en-US is what keeps that comma and decimal point stable.

const priceFractionDigits = 2

export function formatPrice(amount: number): string {
  const formattedAmount = amount.toLocaleString('en-US', {
    minimumFractionDigits: priceFractionDigits,
    maximumFractionDigits: priceFractionDigits,
  })

  return `PHP ${formattedAmount}`
}
