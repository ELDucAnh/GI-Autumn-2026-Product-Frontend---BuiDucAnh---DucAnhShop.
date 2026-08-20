# DucAnhShop - Frontend Developer Assessment 

A comprehensive, production-ready e-commerce frontend built to demonstrate modern React best practices, advanced architecture, and pixel-perfect UI/UX design.

This project was built from the ground up as a showcase for recruitment purposes.

## Live Demo (Local)

**Test Credentials for Mock API:**
- **Username:** `admin`
- **Password:** `123456`

*(The API is simulated locally using Mockoon, providing realistic delays, pagination, and authentication states without needing a real backend).*

## Tech Stack & Architecture

- **Core:** React 18, Vite, React Router v6
- **State Management:** Zustand (for Auth & Cart), URL `useSearchParams` (for filtering/pagination)
- **Styling:** Tailwind CSS (Custom Design System, strict token usage)
- **Data Fetching:** Axios with Interceptors (Handling 401s globally)
- **Infrastructure:** Docker, Docker Compose, Nginx (Reverse Proxy), Mockoon CLI

### Key Architectural Decisions
1. **API-Driven Search & Pagination:** Instead of pulling all 216+ products and filtering them locally (which hurts performance), the app relies on the Mock API to perform server-side pagination and filtering. 
2. **URL State Synchronization:** The `page`, `category`, and `search` states are persisted in the URL. This allows users to bookmark specific search results and use the browser's Back/Forward buttons naturally.
3. **Optimized Rendering:** Uses `React.lazy` for route-level code splitting and native `loading="lazy"` for all product images.
4. **Nginx Reverse Proxy:** The Docker setup uses Nginx to serve the frontend and proxy `/api` requests to the Mockoon container, entirely eliminating CORS issues.

For a deep dive into the technical choices and problem-solving approaches, please review [APPROACH.md](./APPROACH.md) and [DECISION_LOG.md](./DECISION_LOG.md).

## How to Run the Project

To review this project, please run it using the provided Docker environment to ensure the mock API and Nginx reverse proxy function correctly.

### Prerequisites
- Node.js (v18+)
- Docker & Docker Compose

### Step-by-Step Setup

**1. Clone the repository and install dependencies**
```bash
git clone <repo-url>
cd ducanhshop
npm install
```

**2. Generate the Mock Database**
*This step is crucial!* The project contains a custom script to generate over 200+ realistic products and complex Mockoon routing rules (including categories and tags).
```bash
node mock/generateMockData.js
```
*(This will generate the `mock/mockoon-data.json` file used by the mock backend).*

**3. Start the Docker Environment**
Run the following command to build and start both the Nginx frontend and the Mockoon backend containers:
```bash
docker compose up --build -d
```

**4. Access the Application**
Once the containers are running, open your browser and navigate to:
**[http://localhost:3000](http://localhost:3000)**

##  Key Features to Test

When evaluating the project, please try the following flows:

1. **Authentication Flow**
   - Click "Đăng nhập" and use `admin` / `123456`.
   - Notice the toast notifications and how the Header updates to show user context.
   - Test the "Logout" functionality.

2. **Search & Filter (Server-Side Simulation)**
   - Go to "Sản Phẩm".
   - Use the search bar (e.g., type "Socks" or "Shirt") and notice the debounced search.
   - Click on different categories or tags. Observe how the URL updates automatically (`?category=T-Shirt&search=Socks`).
   - Notice the pagination calculation updating correctly based on the filtered dataset.

3. **Cart & State Management**
   - Go to a Product Detail page and select a Color and Size.
   - Add to Cart. Notice the Zustand global state updating the Cart Badge immediately.
   - Change the color by clicking the small color dots or the thumbnail images, notice how they stay perfectly synced.
   - In the Cart, test incrementing/decrementing quantities (buttons disable when reaching limits).

4. **Responsive & Pixel-Perfect UI**
   - Inspect the UI on Mobile, Tablet, and Desktop views.
   - Look at the empty grid slots logic (using CSS Grid `col-span`) to prevent awkward borders.

## Troubleshooting

- **"filter is not a function" or Search returns 1 item:** 
  This means the mock database wasn't generated properly before Docker started. 
  **Fix:** Run `docker compose down`, then `node mock/generateMockData.js`, then `docker compose up --build -d`.

## License
Created for recruitment and demonstration purposes.
