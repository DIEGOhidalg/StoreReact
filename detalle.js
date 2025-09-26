// detalle.js
const productos = {
  iphone: {
    nombre: "iPhone 17 Pro",
    precio: "$999.99",
    descripcion: "El iPhone 17 Pro cuenta con un chip A19 Bionic, cámara triple mejorada y diseño en titanio ultraligero.",
    imagen: "images/Iphone17pro.png"
  },
  macbook: {
    nombre: "Macbook Pro",
    precio: "$1999.99",
    descripcion: "El nuevo MacBook Pro integra el chip M4 Pro, pantalla Liquid Retina XDR y batería de larga duración.",
    imagen: "images/MacbookPro.png"
  },
  vision: {
    nombre: "Apple Vision",
    precio: "$3499.99",
    descripcion: "Apple Vision redefine la realidad aumentada con pantallas micro-OLED y experiencias inmersivas.",
    imagen: "images/AppleVision.png"
  },
  watch: {
    nombre: "Apple Watch Series 9",
    precio: "$399.99",
    descripcion: "El Apple Watch Series 9 incluye medición de oxígeno, pantalla Always-On y mejor integración con iOS.",
    imagen: "images/AppleWatch.png"
  },
  accesorios: {
    nombre: "Accesorios",
    precio: "Desde $19.99",
    descripcion: "Accesorios originales Apple para mejorar tu experiencia con todos los dispositivos.",
    imagen: "images/AppleAccesories.png"
  }
};

// Lee el parámetro id de la URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Muestra los datos
const contenedor = document.getElementById("detalleProducto");
if (productos[id]) {
  const p = productos[id];
  contenedor.innerHTML = `
    <div class="detalle-card">
      <img src="${p.imagen}" alt="${p.nombre}" class="product-img">
      <h1>${p.nombre}</h1>
      <p class="precio">${p.precio}</p>
      <p class="descripcion">${p.descripcion}</p>
      <div class="buttons">
        <a href="#" class="btn">Comprar</a>
        <a href="index.html" class="btn">Volver</a>
      </div>
    </div>
  `;
} else {
  contenedor.innerHTML = `<p>Producto no encontrado</p>`;
}
