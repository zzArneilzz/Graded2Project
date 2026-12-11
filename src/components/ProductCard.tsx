import { Link } from '@tanstack/react-router'
import { AddToCartButton } from '@/components/AddToCartButton'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { formatPrice } from '@/lib/format-price'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="h-full gap-3 py-0">
      <div className="relative">
        <img
          src={product.image}
          alt={`Photo of ${product.name}`}
          className="aspect-square w-full object-cover"
        />
        {product.onSale ? (
          <Badge className="absolute top-2 left-2">Sale</Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 pb-4">
        <p className="text-[13px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
          {product.category}
        </p>
        <h2 className="text-[15px] font-semibold min-[768px]:text-base">
          <Link
            to="/product/$productId"
            params={{ productId: product.id }}
            className="text-foreground"
          >
            {product.name}
          </Link>
        </h2>
        <p className="font-medium">{formatPrice(product.price)}</p>
        <div className="mt-auto">
          <AddToCartButton productId={product.id} productName={product.name} />
        </div>
      </div>
    </Card>
  )
}
