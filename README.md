# The Book Nook App

A production-grade mobile bookstore application built for the Bumpa Mobile Engineer technical assessment.

## Features & Screens

- **Home Screen**: Browse recommended books with lazy-loaded infinite scrolling.
- **Search Screen**: Real-time debounced search for authors and book titles.
- **Book Details**: Deep-dive into a specific book, showcasing an animated "Add to Cart" interaction using Reanimated v4.
- **Cart Screen**: Manage quantities and observe pure-math derivation of subtotal.
- **Checkout**: Simulated checkout form with data validation and an animated success completion state.

## Architectural Choices

This project explicitly adheres to Clean Architecture principles.

### 1. State Management: Redux Toolkit over Context API
The assessment brief suggests Context for simple states but recommends Redux for scalability. Given that a shopping cart inherently requires pure mathematical derivation (subtotals) and cross-cutting global state mutations (modifying quantity deep within a list, reading counts in a tab bar badge), **Redux Toolkit** was chosen. The logic is strictly encapsulated in a pure slice (`cartSlice.ts`), easily testable without UI rendering.

### 2. Networking: Open Library API & Deterministic Mocking
The **Open Library API** was chosen via **RTK Query** (`fetchBaseQuery`). It is free, unauthenticated, and robust.
Because community-driven APIs often miss fields like `price` or `rating`, a deterministic mocking function was written in the RTK `transformResponse` mapper. It mathematically seeds a mock price and rating from the book's string ID. This defensive mapping ensures the exact same book *always* yields the exact same price across every session. The UI never touches raw, unpredictable API data.

### 3. Styling: React Native StyleSheet over NativeWind
As per the strict tech stack guidelines, no utility-CSS libraries were used. Instead, a scalable Design System was built under `src/theme/` (`colors.ts`, `spacing.ts`, `typography.ts`). This ensures visual consistency and prepares the application for potential Dark Mode support without requiring a complete rewrite.

### 4. Animations: Reanimated v4
Subtle, meaningful micro-interactions were prioritized over distracting ones:
- **Book Cards** lightly scale down on touch.
- **Add to Cart** uses a flying clone overlay that scales and fades to the header.
- **Cart Badge** features a spring bounce whenever state changes.
- **Checkout Success** scales in a custom success badge locally rather than navigating to a new bloated screen.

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

## Known Limitations / Future Improvements
- **Offline Support**: While RTK Query handles basic caching, a full offline-first approach (like Redux Persist) would be ideal for a production Cart.
- **Authors API**: Open Library returns author keys rather than full names in the work details endpoint. Given more time, an aggregate query combining Work + Author endpoints would improve data fidelity.
