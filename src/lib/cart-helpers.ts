// Turns saved product ids into products, then works out the total and the
// VAT already included in that total. Names and prices come from the catalogue.

import { findById } from '@/lib/find-by-id'
import type { Product } from '@/types'

const centsPerPeso = 100
const vatParts = 12
const vatInclusiveParts = 112

function roundToTwoDecimals(amount: number): number {
  const cents = Math.round(amount * centsPerPeso)
  return cents / centsPerPeso
}

export function getCartProducts(itemIds: string[], products: Product[]): Product[] {
  const cartProducts: Product[] = []

  for (const itemId of itemIds) {
    const alreadyInCart = cartProducts.some((product) => product.id === itemId)
    if (alreadyInCart) {
      continue
    }

    const product = findById(products, itemId)
    if (product === undefined) {
      continue
    }

    cartProducts.push(product)
  }

  return cartProducts
}

export function calculateCartTotal(products: Product[]): number {
  let total = 0

  for (const product of products) {
    total = total + product.price
  }

  return roundToTwoDecimals(total)
}

// The selling price already includes 12% VAT. The tax is 12 parts out of 112,
// so the VAT inside a total is total x 12 / 112.
export function calculateIncludedVat(total: number): number {
  const includedVat = (total * vatParts) / vatInclusiveParts
  return roundToTwoDecimals(includedVat)
}
