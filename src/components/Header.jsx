import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Header() {
  const [totalStock, setTotalStock] = useState(0)

  useEffect(() => {
    axios.get('http://localhost:2400/productos')
      .then(res => {
        const total = res.data.reduce((sum, p) => sum + p.stock, 0)
        setTotalStock(total)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <header
      style={{
        backgroundColor: '#343a40',
        color: 'white',
        padding: '10px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0',
        minHeight: '100px'
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: '2rem', // 🔧 tamaño más moderado
          fontWeight: '600'   // 🔧 mantiene buena presencia sin ser grande
        }}
      >
        🛍️ Polvos Azules App
      </h1>

      <div
        style={{
          backgroundColor: '#007bff',
          padding: '8px 16px',
          borderRadius: '8px',
          fontWeight: 'bold'
        }}
      >
        Stock total: {totalStock}
      </div>
    </header>
  )
}
