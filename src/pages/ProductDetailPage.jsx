import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function ProductDetailPage() {
  const { productId } = useParams()
  const [producto, setProducto] = useState(null)

  useEffect(() => {
    axios.get(`http://localhost:2400/productos/${productId}`)
      .then(res => setProducto(res.data))
      .catch(err => console.error(err))
  }, [productId])

  if (!producto) return <p style={{ textAlign: "center" }}>Cargando producto...</p>

  return (
    <div className="azul-theme">
      <div className="azul-header">
        <h1>Detalles del Producto</h1>
        <p>{producto.nombre}</p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#fff",
          maxWidth: "700px",
          margin: "40px auto",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={producto.imagen}
          alt={producto.nombre}
          style={{
            width: "300px",
            borderRadius: "15px",
            border: "3px solid #0a2a66",
            objectFit: "cover"
          }}
          onError={(e) => (e.target.src = "/assets/imagen-no-disponible.png")}
        />
        <p style={{ marginTop: "20px", fontSize: "1.1rem", color: "#183d8c", textAlign: "center" }}>
          {producto.descripcion}
        </p>
        <p style={{ color: "#0a2a66", fontWeight: "600" }}>
          💰 Precio: S/ {producto.precio.toFixed(2)}
        </p>
        <p style={{ color: "#0a2a66", fontWeight: "600" }}>
          📦 Stock: {producto.stock}
        </p>

        <Link to="/" style={{ textDecoration: "none" }}>
          <button className="azul-btn">⬅ Volver</button>
        </Link>
      </div>
    </div>
  )
}
