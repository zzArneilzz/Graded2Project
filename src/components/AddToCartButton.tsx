import { Button } from '@/components/ui/button'
import { selectIsInCart, useCartStore } from '@/store/cart-store'

interface AddToCartButtonProps {
  productId: string
  productName: string
  tall?: boolean
}

const listingButtonHeightClassName = 'min-h-11'
const detailButtonHeightClassName = 'min-h-[52px]'

export function AddToCartButton({ productId, productName, tall = false }: AddToCartButtonProps) {
  const isInCart = useCartStore(selectIsInCart(productId))
  const addItem = useCartStore((state) => state.addItem)
  const label = isInCart ? 'Added to cart' : 'Add to cart'
  const heightClassName = tall ? detailButtonHeightClassName : listingButtonHeightClassName
  const addedClassName = `${heightClassName} w-full border-accent bg-accent text-accent-foreground hover:bg-accent hover:text-accent-foreground`
  const defaultClassName = `${heightClassName} w-full`

  return (
    <Button
      type="button"
      variant="outline"
      aria-pressed={isInCart}
      aria-label={isInCart ? `Added ${productName} to cart` : `Add ${productName} to cart`}
      className={isInCart ? addedClassName : defaultClassName}
      onClick={() => {
        addItem(productId)
      }}
    >
      {label}
    </Button>
  )
}
