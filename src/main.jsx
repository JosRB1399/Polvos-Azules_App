import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./app";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import AddProductPage from "./pages/AddProductPage";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          {/* Página principal con la lista de productos */}
          <Route index element={<ProductListPage />} />
          
          {/* Detalle de producto */}
          <Route path="productos/:productId" element={<ProductDetailPage />} />
          
          {/* Página para agregar nuevo producto */}
          <Route path="agregar" element={<AddProductPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
