# The Book Nook App 

A production-grade mobile bookstore application built for the Bumpa Mobile Engineer technical assessment. This project demonstrates best practices in modern React Native architecture, state management, and testing.

## Features & Screens

- **Home Screen**: Browse recommended books with lazy-loaded infinite scrolling powered by RTK Query cache merging.
- **Search Screen**: Real-time search for authors and book titles.
- **Book Details**: Deep-dive into a specific book's details, featuring animated micro-interactions.
- **Cart Screen**: Manage quantities and observe pure-math derivation of the subtotal via Redux.
- **Checkout**: Simulated checkout form with local validation to complete the purchase flow.

##  Architectural Choices

This project uses a highly scalable and maintainable architecture tailored for React Native.

### 1. Navigation: Expo Router
The application uses **Expo Router** (App Router paradigm) for file-based routing. The folder structure strictly separates navigational contexts (e.g., `(tabs)`, `(entry)`), making deep-linking and screen management intuitive.

### 2. State Management: Redux Toolkit & Context API
- **Redux Toolkit**: Chosen for complex, global state mutations. The shopping cart logic is strictly encapsulated in a pure, testable slice (`cartSlice.ts`), which calculates subtotals deterministically.
- **Context API**: A lightweight `ThemeContext` is used to provide application-wide theming (colors and variables), demonstrating an understanding of when to use Context (static/rarely changing data) vs. Redux (frequently updating global state).

### 3. Networking: Open Library API & RTK Query
The **Open Library API** was integrated via **RTK Query** (`fetchBaseQuery` in `booksApi.ts`).
- **Deterministic Mocking**: Because community-driven APIs often miss commercial fields like `price` or `rating`, a deterministic mocking function was written in the RTK `transformResponse` mapper. It mathematically seeds a mock price and rating from the book's string ID, ensuring consistent data across user sessions.
- **Infinite Scrolling**: The API slice implements cache merging (`merge` and `serializeQueryArgs`) to seamlessly handle paginated responses for the Home and Search lists.

### 4. Styling: React Native StyleSheet & Theming
No utility-CSS libraries (like NativeWind) are heavily relied upon. Instead, a scalable Design System was built using React Native's `StyleSheet`. Components dynamically consume theme colors via `ThemeContext`, which prepares the application for full Dark Mode support.

### 5. Animations: Reanimated v4
Subtle, meaningful micro-interactions are implemented using **React Native Reanimated v4**, ensuring animations run on the UI thread for 60fps performance.

## Testing

The project is thoroughly instrumented with **Jest** and **React Native Testing Library**, focusing on both pure business logic and critical UI components.

Run the test suite using:
```bash
npm test
```

*Coverage includes:*
- **Redux Logic**: `cartSlice.ts`, `booksApi.ts`
- **Critical UI Components**: `BookPrice.tsx`, `QuantitySelector.tsx`, `Checkout.tsx`

##  Setup Instructions

1. Ensure you have the latest Expo CLI and Node.js installed.
2. Clone this repository.
3. Run `npm install` to install dependencies.
4. Run `npx expo start -c` to start the Metro Bundler (clearing the cache is recommended for fresh builds).
5. Open via the Expo Go app on your iOS/Android device or a local simulator.

## Future Improvements
- **Offline Support**: While RTK Query handles basic caching, integrating Redux Persist for offline-first cart support would be the next step for a production e-commerce app.
- **Authors API**: Open Library returns author keys rather than full names in the works endpoint. An aggregate query combining Work + Author endpoints would improve data fidelity.
