import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import '../styles.css'

export default function ProductListPage() {
  const [productos, setProductos] = useState([])

  useEffect(() => {
    const data = [
      {
        id: 1,
        nombre: "Camisa de algodón",
        descripcion: "Camisa fresca y cómoda para el día a día.",
        precio: 89.90,
        imagen: "/assets/Camisadealgodón.png"
      },
      {
        id: 2,
        nombre: "Pantalón jean clásico",
        descripcion: "Jean azul oscuro, resistente y moderno.",
        precio: 129.50,
        imagen: "/assets/Pantalónjeanclásico.png"
      },
      {
        id: 3,
        nombre: "Zapatillas deportivas",
        descripcion: "Calzado cómodo ideal para caminar o entrenar.",
        precio: 199.99,
        imagen: "/assets/Zapatillasdeportivas.png"
      },
      {
        id: 4,
        nombre: "Casaca de cuero",
        descripcion: "Casaca elegante de cuero sintético con cierre.",
        precio: 249.00,
        imagen: "/assets/Casacadecuero.png"
      },
      {
        id: 5,
        nombre: "Gorra urbana",
        descripcion: "Gorra con estilo casual y ajustable.",
        precio: 59.90,
        imagen: "/assets/Gorraurbana.png"
      },
      {
        id: 6,
        nombre: "Bolso de cuero",
        descripcion: "Bolso elegante para uso diario o formal.",
        precio: 179.90,
        imagen: "/assets/Bolsodecuero.png"
      }
    ]

    setProductos(data)
  }, [])

  return (
    <div
      className="azul-theme"
      style={{
        minHeight: "100vh",
        backgroundColor: "#CCF2FF",
        margin: 0,
        paddingBottom: "60px", // 🔹 Espacio al final para completar el fondo
      }}
    >

      {/* Encabezado tipo Tienda Angular */}
      <header
        className="azul-header"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          backgroundColor: "#002B5B",
          color: "white",
          padding: "20px 10px",
          borderRadius: "8px",
        }}
      >
        <h1 style={{ marginBottom: "8px", fontSize: "28px" }}>
          Polvos Azules - Rubio Urban Styles
        </h1>
        <p style={{ marginBottom: "16px", fontSize: "16px" }}>
          Descubre nuestra colección urbana y moderna 💙
        </p>
        <button
          className="azul-btn"
          style={{
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "10px 18px",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "background-color 0.3s",
            marginBottom: "20px", // 👈 ESPACIO DEBAJO DEL BOTÓN
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#0056b3")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#007BFF")}
        >
          Cambiar a Modo Claro
        </button>
      </header>

      {/* Filtros */}
      <div
        className="filtros"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          margin: "25px 0",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Buscar producto..."
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            width: "250px",
            fontSize: "1rem",
          }}
        />
        <input
          type="number"
          placeholder="💰 Precio mínimo (S/)"
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            width: "200px",
            fontSize: "1rem",
          }}
        />
        <input
          type="number"
          placeholder="💰 Precio máximo (S/)"
          style={{
            padding: "10px 15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            width: "200px",
            fontSize: "1rem",
          }}
        />
      </div>

      {/* Cuadrícula de productos */}
     <div
        className="product-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '30px',
          justifyItems: 'center',
          padding: '60px 40px 40px', // 🔹 Más espacio arriba (antes era 20px)
        }}
      >
        {productos.map((p) => (
          <ProductCard key={p.id} producto={p} />
        ))}
      </div>
    </div>
  )
}
