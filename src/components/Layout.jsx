import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'

export default function Layout() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      <Header />

      {/* 🔧 Nav eliminado — mantenemos solo el Header y el contenido */}
      <div style={{ padding: '20px' }}>
        <Outlet />
      </div>
    </div>
  )
}
