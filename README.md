# Road to 28 - Mission 2

## Product

My app is called Guhit Bulilit, and it lets kids pick art stuff like crayons, colored pencils and oil pastels and put them in a cart, and the button turns blue when you add something! You can't get it delivered to your house, so you have to ask your mom or dad to take you to the store in UP Diliman to pick it up.

Guhit Bulilit sells non-perishable art materials: paper, coloring materials, and paint tools.

## Tech Stack

- React + TypeScript
- Zustand (cart state)
- shadcn/ui
- Vite
- Tailwind CSS
- TanStack Router

React, TypeScript, Zustand, shadcn/ui, Tailwind CSS, TanStack Router, Vite.

## Pages

- Product Listing (`/`): a responsive grid of all 12 products with price, a Sale badge, a Sort control, and an Add to cart button.
- Product Detail (`/product/<id>`): one product with a photo, price, description, specifications, pickup and returns details, and Add to cart.
- Cart (`/cart`): the added products (one of each) with Remove, a total in PHP with the VAT included, and an empty state. The cart is kept after a page refresh.

## Setup

Node.js 20.19 or newer, or 22.12 or newer.

Run these two commands in your project root:

```
git clone https://github.com/zzArneilzz/Graded2Project
cd Graded2Project
npm install
npm run dev

```

## Screenshots

![Product listing of the art materials with prices and Add to cart](docs/screenshots/Project%20Home%20Page.png)

![One product page with the photo, price, and Add to cart](docs/screenshots/Product%20Item%20Page.png)

![Cart with the added products, Remove, and the peso total](docs/screenshots/Product%20Cart%20Page.png)
