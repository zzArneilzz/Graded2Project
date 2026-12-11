import { Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format-price'
import { useCartStore } from '@/store/cart-store'
import type { Product } from '@/types'

interface CartItemRowProps {
  product: Product
}

export function CartItemRow({ product }: CartItemRowProps) {
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <li className="flex flex-col gap-3 border-b border-border py-4 min-[768px]:flex-row min-[768px]:items-center">
      <div className="flex min-w-0 flex-1 gap-4">
        <img
          src={product.image}
          alt={`Photo of ${product.name}`}
          className="size-24 shrink-0 rounded-lg bg-surface object-cover"
        />
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold min-[768px]:text-base">
            <Link
              to="/product/$productId"
              params={{ productId: product.id }}
              className="text-foreground"
            >
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.category}</p>
          {product.onSale ? <Badge className="mt-2">Sale</Badge> : null}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 min-[768px]:justify-end">
        <p className="font-medium">{formatPrice(product.price)}</p>
        <Button
          type="button"
          variant="link"
          className="h-auto min-h-11 px-0 text-accent underline"
          aria-label={`Remove ${product.name}`}
          onClick={() => {
            removeItem(product.id)
          }}
        >
          Remove
        </Button>
      </div>
    </li>
  )
}
