import React from 'react' 
import { Link } from 'react-router-dom'

export default function ProductCard({ producto }) {
  return (
   <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '12px',
        padding: '15px',
        textAlign: 'center',
        backgroundColor: '#002B5B', // 🔹 Color de fondo azul oscuro
        color: '#CCF2FF',              // 🔹 Texto blanco para contraste
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        width: '400px',
        height: '370px',
        margin: '12px auto',
      }}

      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.03)'
        e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.2)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)'
        e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)'
      }}
    >
      <img
        src={producto.imagen}
        alt={producto.nombre}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '10px',
          marginBottom: '10px',
        }}
      />

      {/* Nombre del producto */}
      <h3
        style={{
          fontSize: '1.2rem',
          color: '#CCF2FF', // 💙 Nombre del producto con color celeste claro
          margin: '10px 0 8px',
          fontWeight: 'bold',
        }}
      >
        {producto.nombre}
      </h3>

      {/* Descripción */}
      <p
        style={{
          fontSize: '0.95rem',
          color: '#CCF2FF', // 💙 Color celeste claro para la descripción
          margin: '0 0 10px',
        }}
      >
        {producto.descripcion}
      </p>

      {/* Precio */}
      <p
        style={{
          fontSize: '1rem',
          fontWeight: 'bold',
          marginBottom: '15px',
          color: '#FFFFFF', // 🤍 Precio en color blanco
        }}
      >
        💵 S/ {producto?.precio ? Number(producto.precio).toFixed(2) : '0.00'}
      </p>

      {/* Botón Agregar al carrito */}
      <Link
        to={`/productos/${producto.id}`}
        style={{
          display: 'inline-block',
          padding: '10px 16px',
          borderRadius: '10px',
          backgroundColor: '#1565C0', // 👈 Botón azul fuerte
          color: '#fff',
          fontWeight: 'bold',
          textDecoration: 'none',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          transition: 'background-color 0.3s',
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = '#0D47A1')
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = '#1565C0')
        }
      >
        Agregar al carrito
      </Link>
    </div>
  )
}
