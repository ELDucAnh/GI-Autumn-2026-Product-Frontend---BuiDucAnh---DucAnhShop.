# APPROACH.md

## Why React + Vite?

Vite provides an extremely fast local development environment via native ES modules, with no bundling step during development — the browser requests modules directly, so startup time stays nearly instant regardless of project size. For production, Vite uses Rollup under the hood, which produces highly optimized, tree-shaken output with automatic chunk splitting. React is the natural fit for the component-based, state-driven UI this assessment requires.

## Why Zustand?

Zustand is chosen over Redux because it offers a minimal, hook-based API with virtually no boilerplate. There are no actions, reducers, or providers to wire up — a store is just a function. For the scope of this project (auth state and cart state), that simplicity is an advantage: the store is easy to read, easy to test, and straightforward to persist to `localStorage`. Redux would add significant overhead without meaningful benefit at this scale.

## Server-Side Pagination & Hybrid Search

Instead of pulling all 200+ products in a single API call and paginating locally, the app delegates default pagination to the Mock API by passing `page` and `limit` as query parameters. This reduces the initial data payload transferred over the network, improves Time-to-Interactive (TTI), and consumes less memory on low-end devices. 

**Hybrid Search Approach:** 
Since a static mock server (Mockoon) cannot perform dynamic text searching natively, the app uses a clever hybrid approach. When a user actively searches for a product (e.g., "Socks"), the frontend dynamically fetches the complete product catalog (`/product/all`) and performs the text filtering and pagination locally on the client. This ensures a seamless and realistic UX while working around the limitations of a static mock backend.

## Route-Level Code Splitting (`React.lazy`)

`React.lazy` is used for all major route components (`LoginPage`, `ProductListPage`, `ProductDetailPage`). Each page's JavaScript bundle is only downloaded when the user navigates to that route, keeping the initial bundle small and improving first-load performance. `Suspense` wraps the router with a lightweight fallback so the transition remains smooth.

## Native Image Lazy Loading

The native `loading="lazy"` attribute is used on all product `<img>` tags to defer loading off-screen images until the user scrolls near them. It is preferred over JS-based Intersection Observer solutions because it is now universally supported in modern browsers, requires zero dependencies, and adds no runtime overhead. For a product grid with potentially hundreds of images, this meaningfully reduces bandwidth usage and speeds up initial render.

## URL State Synchronization

React Router's `useSearchParams` is used to persist `page`, `category`, and `search` states in the URL rather than in component state. This means users can bookmark a specific filtered view, share a link directly to a search result, and use the browser's Back/Forward buttons naturally without losing their place. It also keeps the component simpler — the URL is the single source of truth, so there is no need to sync separate state variables with each other.

## Pixel-Perfect UI & CSS Grid

To ensure the grid layout remains perfectly structured without drawing awkward 1px borders around empty spaces (when a row isn't fully filled), the app utilizes CSS Grid's `col-span` property. By dynamically calculating empty cells and merging them into a single `col-span-X` element, the empty spaces remain completely blank without breaking the outer container's border rules.

## Docker Architecture

The frontend is built inside a Node Alpine container (multi-stage build) and the compiled static files are then served by Nginx in a separate, minimal Alpine image — keeping the final image size small. Nginx is configured both to serve the React app and as a reverse proxy: all `/api/*` requests are forwarded via `proxy_pass` to the `mock-api` container on the internal Docker network. This means the browser only ever communicates with a single origin, completely eliminating CORS issues without needing to configure any CORS headers on the mock API side.
