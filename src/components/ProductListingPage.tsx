import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ProductGrid } from '@/components/ProductGrid'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { products } from '@/data/products'
import { getProductById } from '@/lib/catalogue'
import {
  defaultSortOptionId,
  sortOptions,
  sortProducts,
} from '@/lib/sort-products'
import { useCartStore } from '@/store/cart-store'

const sortItems = sortOptions.map((option) => ({
  value: option.id,
  label: option.label,
}))

function productCountLabel(count: number): string {
  if (count === 1) {
    return '1 product'
  }
  return `${count} products`
}

function findProductIdWithNewClick(
  previousClicks: Record<string, number>,
  nextClicks: Record<string, number>,
): string | undefined {
  const productIds = Object.keys(nextClicks)
  for (const productId of productIds) {
    const previousCount = previousClicks[productId] ?? 0
    const nextCount = nextClicks[productId] ?? 0
    if (nextCount > previousCount) {
      return productId
    }
  }
  return undefined
}

export function ProductListingPage() {
  const addClicks = useCartStore((state) => state.addClicks)
  const previousClicks = useRef(addClicks)
  const [sortOptionId, setSortOptionId] = useState(defaultSortOptionId)
  const [statusMessage, setStatusMessage] = useState('')
  const sortedProducts = sortProducts(products, sortOptionId)

  useEffect(() => {
    const changedProductId = findProductIdWithNewClick(previousClicks.current, addClicks)
    previousClicks.current = addClicks
    if (changedProductId === undefined) {
      return
    }

    const product = getProductById(changedProductId)
    if (product === undefined) {
      return
    }

    // Clear the sentence first so a repeat click is announced again.
    setStatusMessage('')
    const timer = window.setTimeout(() => {
      setStatusMessage(`Added ${product.name} to your cart.`)
    }, 0)

    return () => {
      window.clearTimeout(timer)
    }
  }, [addClicks])

  return (
    <div className="flex flex-col gap-6 py-6">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          <li>
            <Link to="/" className="text-accent">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Art supplies</li>
        </ol>
      </nav>
      <div>
        <h1 className="text-[28px] leading-[1.15] font-bold min-[768px]:text-[34px] min-[1200px]:text-[40px]">
          Art supplies
        </h1>
        <p className="mt-2 text-base text-text-secondary min-[768px]:text-lg">
          Paper, colors and paint tools for kids.
        </p>
      </div>
      <div className="flex items-center justify-between gap-4">
        <p className="hidden min-[768px]:block">{productCountLabel(products.length)}</p>
        <div className="ml-auto flex items-center gap-2">
          <Label htmlFor="sort">Sort</Label>
          <Select
            items={sortItems}
            value={sortOptionId}
            onValueChange={(value) => {
              if (typeof value !== 'string') {
                return
              }
              setSortOptionId(value)
            }}
          >
            <SelectTrigger id="sort" className="min-h-11">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <p
        role="status"
        className={
          statusMessage === ''
            ? 'min-h-6'
            : 'min-h-6 rounded-md bg-accent-soft px-3 py-2'
        }
      >
        {statusMessage}
      </p>
      <ProductGrid products={sortedProducts} />
    </div>
  )
}
