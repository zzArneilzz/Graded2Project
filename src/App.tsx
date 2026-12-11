import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { CartPage } from '@/components/CartPage'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { NotFoundPage } from '@/components/NotFoundPage'
import { PageContainer } from '@/components/PageContainer'
import { ProductDetailPage } from '@/components/ProductDetailPage'
import { ProductListingPage } from '@/components/ProductListingPage'
import { SkipLink } from '@/components/SkipLink'

function RootLayout() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" tabIndex={-1}>
        <PageContainer>
          <Outlet />
        </PageContainer>
      </main>
      <Footer />
    </>
  )
}

function ProductDetailRoute() {
  const { productId } = productDetailRoute.useParams()
  return <ProductDetailPage productId={productId} />
}

const rootRoute = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

const listingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: ProductListingPage,
})

const productDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$productId',
  component: ProductDetailRoute,
})

const cartRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: CartPage,
})

export const routeTree = rootRoute.addChildren([
  listingRoute,
  productDetailRoute,
  cartRoute,
])
