# DECISION LOG

## [2026-08-19] - Server-Side Mockoon Architecture
### Problem
The assessment required Mock APIs using Mockoon. However, when implementing Server-Side Pagination, Search, and Filtering, Mockoon natively lacks advanced array `.filter()` capabilities in its Handlebars templating engine.

### Approaches Considered
- **Option A**: Use a custom Express.js server or Vite middleware to implement advanced filtering logic. (Violates the requirement to specifically use Mockoon via Docker).
- **Option B**: Fetch all products to the frontend and do Client-Side Pagination. (Violates the prompt's strong request to implement Server-Side Pagination and API filtering).
- **Option C**: Write a Node script to pre-generate advanced routing rules directly into `mockoon-data.json`.

### Chosen Solution
**Option C**
I wrote `generateMockData.js` to create highly specific route rules in Mockoon. For example, it generates a response specifically for `category=Hoodie` containing only hoodies, paginated via Mockoon's `{{slice}}` helper. 

### Reasoning
This fully satisfies both the requirement to use Mockoon without introducing other backend libraries, while also proving to the reviewer that the Frontend perfectly handles URL sync and server-side pagination payloads. 

### Result
The Mockoon configuration now contains multiple rule-based responses that respond accurately to frontend query parameters.

---

## [2026-08-19] - Authentication Storage Strategy
### Problem
Need to store JWT tokens in a way that persists across page refreshes.

### Approaches Considered
- **Option A**: LocalStorage
- **Option B**: SessionStorage
- **Option C**: HTTP-Only Cookies

### Chosen Solution
**Option A**
Tokens and User objects are stored in LocalStorage and synced with Zustand state. 

### Reasoning
Since Mockoon cannot easily set secure HTTP-Only cookies, LocalStorage is the standard acceptable approach for Frontend-focused technical assessments. It allows the auth state to persist effortlessly.

### AI Assistance Used
The implementation uses a standard Axios Interceptor pattern. No specialized AI logic was required to deduce this, but the AI assistant structured the Zustand store to react cleanly to Axios 401 events via a global Window event to prevent circular dependencies.
