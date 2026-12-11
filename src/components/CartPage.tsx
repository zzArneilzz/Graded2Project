import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { CartItemRow } from '@/components/CartItemRow'
import { cartItemCountLabel, OrderSummary } from '@/components/OrderSummary'
import { products } from '@/data/products'
import { calculateCartTotal, getCartProducts } from '@/lib/cart-helpers'
import { getProductById } from '@/lib/catalogue'
import { selectCartItemIds, useCartStore } from '@/store/cart-store'

function findRemovedProductId(previousIds: string[], nextIds: string[]): string | undefined {
  for (const productId of previousIds) {
    if (!nextIds.includes(productId)) {
      return productId
    }
  }
  return undefined
}

function EmptyCart() {
  return (
    <div className="mt-6">
      <h2 className="text-lg font-bold">Cart is empty</h2>
      <p className="mt-2 text-text-secondary">Browse paper, coloring materials and paint tools.</p>
      <p className="mt-4">
        <Link to="/" className="text-accent underline">
          ← Continue shopping
        </Link>
      </p>
    </div>
  )
}

export function CartPage() {
  const itemIds = useCartStore(selectCartItemIds)
  const previousIds = useRef(itemIds)
  const [statusMessage, setStatusMessage] = useState('')
  const cartProducts = getCartProducts(itemIds, products)
  const itemCount = cartProducts.length
  const total = calculateCartTotal(cartProducts)

  useEffect(() => {
    const removedProductId = findRemovedProductId(previousIds.current, itemIds)
    previousIds.current = itemIds
    if (removedProductId === undefined) {
      return
    }

    const product = getProductById(removedProductId)
    if (product === undefined) {
      return
    }

    // Clear the sentence first so the next removal is announced again.
    setStatusMessage('')
    const timer = window.setTimeout(() => {
      setStatusMessage(`Removed ${product.name} from your cart.`)
    }, 0)

    return () => {
      window.clearTimeout(timer)
    }
  }, [itemIds])

  return (
    <div className="py-6">
      <h1 className="text-[28px] leading-[1.15] font-bold min-[768px]:text-[34px] min-[1200px]:text-[40px]">
        Your cart{' '}
        <span className="text-lg font-normal text-muted-foreground">
          ({cartItemCountLabel(itemCount)})
        </span>
      </h1>
      <p
        role="status"
        className={
          statusMessage === ''
            ? 'mt-4 min-h-6'
            : 'mt-4 min-h-6 rounded-md bg-accent-soft px-3 py-2'
        }
      >
        {statusMessage}
      </p>
      {itemCount === 0 ? (
        <EmptyCart />
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8 min-[1200px]:grid-cols-[minmax(0,1fr)_400px] min-[1200px]:items-start min-[1200px]:gap-14">
          <section aria-labelledby="cart-items-heading">
            <h2 id="cart-items-heading" className="sr-only">
              Items in your cart
            </h2>
            <ul>
              {cartProducts.map((product) => (
                <CartItemRow key={product.id} product={product} />
              ))}
            </ul>
            <p className="mt-4">
              <Link to="/" className="text-accent underline">
                ← Continue shopping
              </Link>
            </p>
          </section>
          <OrderSummary itemCount={itemCount} total={total} />
        </div>
      )}
    </div>
  )
}
