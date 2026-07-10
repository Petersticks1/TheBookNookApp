# The Book Nook App

A production-grade mobile bookstore application built for the Bumpa Mobile Engineer technical assessment.

## Features & Screens

- **Home Screen**: Browse recommended books with lazy-loaded infinite scrolling powered by RTK Query cache merging.
- **Search Screen**: Real-time search for authors and book titles.
- **Book Details**: Deep-dive into a specific book's details.
- **Cart Screen**: Manage quantities and observe pure-math derivation of the subtotal.
- **Checkout**: Simulated checkout form to complete the purchase flow.

## Architectural Choices

This project uses a scalable and maintainable architecture tailored for React Native.

### 1. Navigation: Expo Router
The application uses **Expo Router** (App Router paradigm) for file-based routing. The folder structure strictly separates navigational contexts (e.g., `(tabs)`, `(entry)`).

### 2. State Management: Redux Toolkit & Context API
- **Redux Toolkit**: Chosen for complex, global state mutations. The shopping cart logic is strictly encapsulated in a pure slice (`cartSlice.ts`), which calculates subtotals deterministically.
- **Context API**: A lightweight `ThemeContext` is used to provide application-wide theming (colors and variables), demonstrating an understanding of when to use Context vs. Redux.

### 3. Networking: Open Library API & RTK Query
The **Open Library API** was chosen and integrated via **RTK Query** (`fetchBaseQuery` in `booksApi.ts`).
- **Deterministic Mocking**: Because community-driven APIs often miss fields like `price` or `rating`, a deterministic mocking function was written in the RTK `transformResponse` mapper. It mathematically seeds a mock price and rating from the book's string ID, ensuring consistent data across sessions.
- **Infinite Scrolling**: The API slice implements cache merging (`merge` and `serializeQueryArgs`) to seamlessly handle paginated responses for the Home and Search lists.

### 4. Styling: React Native StyleSheet & Theming
No utility-CSS libraries (like NativeWind) are heavily relied upon. Instead, a scalable Design System was built using React Native's `StyleSheet`. Components dynamically consume theme colors via `ThemeContext`, which prepares the application for full Dark Mode support without requiring a complete rewrite. (A basic `global.css` is also present for root web/font definitions).

### 5. Animations: Reanimated v4
Subtle, meaningful micro-interactions are implemented using **React Native Reanimated v4** (`react-native-reanimated`).

## Setup Instructions

1. Ensure you have the Expo CLI and Node installed.
2. Clone this repository.
3. Run `npm install` to install dependencies.
4. Run `npx expo start -c` to start the Metro Bundler (clearing cache is recommended).
5. Open via the Expo Go app on your iOS/Android device or a local simulator.

## Testing

The project is fully instrumented with Jest and React Native Testing Library.
Run the test suite using:
```bash
npm test
```

*Coverage includes:*
- Pure Redux reducers (`cartSlice`)
- Critical UI components (`BookPrice`, `QuantitySelector`)


