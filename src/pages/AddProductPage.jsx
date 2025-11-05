import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function AddProductPage() {
  const navigate = useNavigate();
  const [nuevo, setNuevo] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    imagen: "",
  });

  const handleChange = (e) => {
    setNuevo({ ...nuevo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:2400/productos", nuevo)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };

  return (
    <div className="azul-theme" style={{ padding: "40px" }}>
      <div className="azul-header">
        <h1>Agregar nuevo producto</h1>
        <p>Completa los campos para añadir un producto a la tienda</p>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "500px",
          margin: "40px auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          placeholder="Ej. Audífonos JBL"
          onChange={handleChange}
          required
          className="form-input"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "2px solid #0a2a66",
            outline: "none",
          }}
        />

        <label htmlFor="descripcion">Descripción</label>
        <input
          id="descripcion"
          name="descripcion"
          placeholder="Ej. Sonido de alta calidad Bluetooth"
          onChange={handleChange}
          required
          className="form-input"
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "2px solid #0a2a66",
          }}
        />

        <label htmlFor="precio">Precio</label>
        <input
          id="precio"
          name="precio"
          type="number"
          step="0.01"
          placeholder="Ej. 249.99"
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "2px solid #0a2a66",
          }}
        />

        <label htmlFor="stock">Stock</label>
        <input
          id="stock"
          name="stock"
          type="number"
          placeholder="Ej. 50"
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "2px solid #0a2a66",
          }}
        />

        <label htmlFor="imagen">URL de imagen</label>
        <input
          id="imagen"
          name="imagen"
          placeholder="Ej. /assets/altavoz-bluetooth-jbl.png"
          onChange={handleChange}
          required
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "2px solid #0a2a66",
          }}
        />

        <button type="submit" className="azul-btn">
          Guardar Producto
        </button>

        <Link to="/" style={{ textAlign: "center", marginTop: "10px" }}>
          <button type="button" className="azul-btn">⬅ Volver</button>
        </Link>
      </form>
    </div>
  );
}
