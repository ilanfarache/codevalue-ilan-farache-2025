# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

🛠 Project Overview

This project is a React + Vite application implementing a small product management interface with:

- A list view for products

- A sidebar drawer for product details

- A sidebar form for creating new products

- React Router (nested routes) for dynamic sidebar behavior

- Redux Toolkit for global product state management

- CSS Modules for scoped styling

This structure mimics a modern SaaS dashboard UI.

📦 Features Implemented
🔹 Products List

Displays all products with search, filters, sorting, and quick actions.

🔹 Sidebar Layout (Dynamic)

I use nested routes and a shared layout to keep the list always visible while opening a sidebar for:

Viewing product details → /products/:id

Creating a new product → /products/new

This pattern preserves context and offers a smooth UX.

🔹 Create Product Form

Form for adding new products with:

- Local state

- Validation

- UUID generation

- Default image

- Redux addProduct integration

🔹 Product Details (Edit Mode)

- Allows updating an existing product with:

- Editable fields

- Validation

- Redux updateProduct integration
