import { useEffect, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { AddToCartButton } from '@/components/AddToCartButton'
import { ProductSpecs } from '@/components/ProductSpecs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { getProductById } from '@/lib/catalogue'
import { formatPrice } from '@/lib/format-price'
import { isValidProductId } from '@/lib/product-id-check'
import { selectAddClicks, useCartStore } from '@/store/cart-store'
import type { Product } from '@/types'

// These two lines are fixed copy on every product. The catalogue has no stock field.
const inStockFact = 'In stock — store pickup only, no delivery'
const returnsFact =
  '30-day returns on unopened items — bring official receipt of purchase'
const pickupReturnsText =
  'Orders are for pickup at the Guhit Bulilit store in Barangay UP Diliman; we don’t offer delivery. Return unopened items within 30 days. Please bring official receipt of purchase.'

const specificationsSectionId = 'specifications'
const pickupSectionId = 'pickup'

interface ProductDetailPageProps {
  productId: string
}

interface ProductDetailProps {
  product: Product
}

function hasDescription(product: Product): boolean {
  return product.description !== undefined && product.description !== ''
}

function ProductNotFound() {
  return (
    <div className="py-6">
      <h1 className="text-[28px] leading-[1.15] font-bold min-[768px]:text-[34px] min-[1200px]:text-[40px]">
        Product not found
      </h1>
      <p className="mt-4">
        <Link to="/" className="text-accent underline">
          Home
        </Link>
      </p>
    </div>
  )
}

function ProductDetail({ product }: ProductDetailProps) {
  const specs = product.specs ?? []
  const hasSpecs = specs.length > 0
  const openSectionIds = hasSpecs ? [specificationsSectionId] : []
  const addClicks = useCartStore(selectAddClicks(product.id))
  const previousClicks = useRef({ productId: product.id, addClicks })
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    const sameProduct = previousClicks.current.productId === product.id
    const clickCountIncreased = addClicks > previousClicks.current.addClicks
    previousClicks.current = { productId: product.id, addClicks }
    if (!sameProduct || !clickCountIncreased) {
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
  }, [addClicks, product.id, product.name])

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
          <li>{product.category}</li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <div className="grid grid-cols-1 gap-8 min-[1200px]:grid-cols-[1.15fr_1fr] min-[1200px]:gap-16">
        <div className="relative overflow-hidden rounded-[16px] bg-surface">
          <img
            src={product.image}
            alt={`Photo of ${product.name}`}
            className="aspect-square w-full object-cover min-[768px]:aspect-[4/3] min-[1200px]:aspect-square"
          />
          {product.onSale ? <Badge className="absolute top-4 left-4">Sale</Badge> : null}
        </div>
        <div>
          <p className="text-[13px] font-medium tracking-[0.04em] text-muted-foreground uppercase">
            {product.category}
          </p>
          <h1 className="mt-2 text-[28px] leading-[1.15] font-bold min-[768px]:text-[34px] min-[1200px]:text-[40px]">
            {product.name}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[20px] leading-none font-bold min-[768px]:text-[22px] min-[1200px]:text-[24px]">
              {formatPrice(product.price)}
            </span>
            {product.onSale ? <Badge>Sale</Badge> : null}
            <span className="text-sm text-muted-foreground">VAT inclusive</span>
          </p>
          {hasDescription(product) ? (
            <p className="mt-4 text-base text-text-secondary">{product.description}</p>
          ) : null}
          <div className="mt-4">
            <AddToCartButton productId={product.id} productName={product.name} tall />
          </div>
          <p
            role="status"
            className={
              statusMessage === ''
                ? 'mt-3 min-h-6'
                : 'mt-3 min-h-6 rounded-md bg-accent-soft px-3 py-2'
            }
          >
            {statusMessage}
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-text-secondary">
            <li>{inStockFact}</li>
            <li>{returnsFact}</li>
          </ul>
          <Separator className="mt-6" />
          <Accordion multiple defaultValue={openSectionIds}>
            {hasSpecs ? (
              <AccordionItem value={specificationsSectionId}>
                <AccordionTrigger className="text-base font-semibold hover:no-underline">
                  Specifications
                </AccordionTrigger>
                <AccordionContent>
                  <ProductSpecs specs={specs} />
                </AccordionContent>
              </AccordionItem>
            ) : null}
            <AccordionItem value={pickupSectionId}>
              <AccordionTrigger className="text-base font-semibold hover:no-underline">
                Pickup & returns
              </AccordionTrigger>
              <AccordionContent>
                <p>{pickupReturnsText}</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  )
}

export function ProductDetailPage({ productId }: ProductDetailPageProps) {
  const productIdIsValid = isValidProductId(productId)
  const product = productIdIsValid ? getProductById(productId) : undefined

  if (product === undefined) {
    return <ProductNotFound />
  }

  return <ProductDetail product={product} />
}
