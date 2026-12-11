import { Separator } from '@/components/ui/separator'
import { calculateIncludedVat } from '@/lib/cart-helpers'
import { formatPrice } from '@/lib/format-price'

// One product is "1 item". Every other count, including zero, uses "items".
export function cartItemCountLabel(count: number): string {
  if (count === 1) {
    return '1 item'
  }
  return `${count} items`
}

interface OrderSummaryProps {
  itemCount: number
  total: number
}

export function OrderSummary({ itemCount, total }: OrderSummaryProps) {
  // Prices already include 12% VAT. The tax is 12 parts of 112, so the VAT
  // inside the total is total x 12 / 112.
  const includedVat = calculateIncludedVat(total)

  return (
    <section className="rounded-[16px] bg-surface p-6" aria-labelledby="order-summary-heading">
      <h2 id="order-summary-heading" className="text-lg font-bold">
        Order summary
      </h2>
      <p className="mt-3 text-sm">
        <strong>Store pickup only — no delivery.</strong> Collect your order at the Guhit Bulilit
        store in Barangay UP Diliman.
      </p>
      <dl className="mt-4 grid gap-3">
        <div className="flex items-center justify-between gap-4">
          <dt>Subtotal ({cartItemCountLabel(itemCount)})</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
        <Separator />
        <div className="flex items-center justify-between gap-4 font-bold">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <p className="mt-2 text-sm text-muted-foreground">
        Includes 12% VAT of {formatPrice(includedVat)}
      </p>
    </section>
  )
}
