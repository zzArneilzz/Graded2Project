import { products } from '@/data/products'
import { findById } from '@/lib/find-by-id'
import type { Product } from '@/types'

export function getProductById(id: string): Product | undefined {
  return findById(products, id)
}
