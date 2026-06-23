# Government Announcements Feed

A lightweight, single-page React and TypeScript application that allows residents to browse, search, category-filter, and bookmark official government announcements.

## Getting Started

Follow these steps to run the application locally:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```
   This runs the app in development mode. Open `http://localhost:5173` to view it in your browser.

3. **Run checks and tests:**
   ```bash
   npm test         # Runs Jest test suites
   npm run lint     # Runs ESLint checks
   npm run build    # Compiles TypeScript and builds production assets
   ```

---

## Architecture Decisions

- **State Management**: A unified React Context (`AppContext`) is used to manage the announcements feed loading/error states and bookmark items. This keeps the state containerized, avoiding prop-drilling bookmarks between the feed card, navigation bar, and detail page.
- **Routing & Navigation**: React Router manages the transition between the feed (`/announcements`), detail view (`/announcements/:id`), and bookmarks page (`/bookmarks`).
- **Filter State in URLs**: Search query (`q`) and category filter state are synced directly with the browser's search query parameters. This ensures that the user's filter state is preserved in browser history, allowing a natural "Back" navigation experience from detail pages back to the feed.
- **Deep Linking / Direct Landing**: When a user lands directly on a detail page link (e.g. `/announcements/7`), the component detects that the global feed is not yet loaded and fetches only that single post from the `/posts/:id` endpoint as a fallback.

---

## Trade-offs and Limitations

- **Client-side Filtering**: Filtering and search are performed entirely client-side. Since the mock endpoint returns only 100 items, this delivers a fast, real-time user experience without extra network overhead. For a production app with a larger dataset, pagination and server-side search would be required.
- **Bookmarks Storage**: Bookmarked announcements are stored fully in `localStorage` as serialized objects. This ensures bookmarks load instantly even if the feed fetch fails. In a real-world system, we would store bookmark links/IDs and fetch details from a database.
- **No Search Debounce**: Since filtering is fully local, search is updated instantaneously on input change without debouncing. We would add a debounce if the search input triggered server-side API requests.
