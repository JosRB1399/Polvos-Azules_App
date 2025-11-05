import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ProductListPage from './pages/ProductListPage'
import ProductDetailPage from './pages/ProductDetailPage'
import AddProductPage from './pages/AddProductPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<ProductListPage />} />
        <Route path="productos/:productId" element={<ProductDetailPage />} />
        <Route path="add-producto" element={<AddProductPage />} />
      </Route>
    </Routes>
  )
}
