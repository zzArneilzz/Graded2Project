// Turns the catalogue into a new list for the Sort control. The catalogue
// itself is left unchanged. An unknown choice uses the default order.

import type { Product } from '@/types'

export const sortOptions = [
  // Price: low to high. This is the default. The cheapest product comes first.
  { id: 'price-asc', label: 'Price: low to high' },
  // Price: high to low. The dearest product comes first.
  { id: 'price-desc', label: 'Price: high to low' },
  // Name: A to Z. Names are compared as plain text.
  { id: 'name-asc', label: 'Name: A to Z' },
  // Name: Z to A. This is the reverse of A to Z.
  { id: 'name-desc', label: 'Name: Z to A' },
  // On sale first. Sale items come before the others, then each group is
  // ordered by price, low to high.
  { id: 'sale', label: 'On sale first' },
]

export const defaultSortOptionId = 'price-asc'

function compareByPriceLowToHigh(first: Product, second: Product): number {
  return first.price - second.price
}

function compareByNameAToZ(first: Product, second: Product): number {
  return first.name.localeCompare(second.name, 'en')
}

// Builds a new list in the chosen order. The catalogue array is not changed.
export function sortProducts(products: Product[], option: string): Product[] {
  const sortedProducts = products.slice()

  if (option === 'price-desc') {
    sortedProducts.sort((first, second) => second.price - first.price)
    return sortedProducts
  }

  if (option === 'name-asc') {
    sortedProducts.sort(compareByNameAToZ)
    return sortedProducts
  }

  if (option === 'name-desc') {
    sortedProducts.sort((first, second) => compareByNameAToZ(second, first))
    return sortedProducts
  }

  if (option === 'sale') {
    sortedProducts.sort((first, second) => {
      if (first.onSale !== second.onSale) {
        return first.onSale ? -1 : 1
      }
      return compareByPriceLowToHigh(first, second)
    })
    return sortedProducts
  }

  sortedProducts.sort(compareByPriceLowToHigh)
  return sortedProducts
}
