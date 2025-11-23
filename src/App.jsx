import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProductsPage from "./pages/Products/ProductsPage";
import ProductsLayout from "./pages/Products/ProductsLayout";

function App() {

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Navigate to="/products" replace />} />

        <Route path="/products" element={<ProductsLayout />}>

          <Route index element={<ProductsPage />} />
          <Route path="new-product" element={<ProductsPage />} />
          <Route path=":id" element={<ProductsPage />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
