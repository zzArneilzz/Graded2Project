import { ProductCard } from '@/components/ProductCard'
import type { Product } from '@/types'

interface ProductGridProps {
  products: Product[]
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 min-[768px]:grid-cols-3 min-[768px]:gap-x-5 min-[768px]:gap-y-10 min-[1200px]:grid-cols-4 min-[1200px]:gap-x-6">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}
