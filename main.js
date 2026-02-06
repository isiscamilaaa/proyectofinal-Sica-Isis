document.addEventListener("DOMContentLoaded", () => {

  const contenedorMuffins = document.querySelector("#contenedor-muffins");
  const iconoCarrito = document.querySelector(".carrito");
  const contenedorCarrito = document.querySelector("#carrito");
  const listaCarrito = document.querySelector("#lista-carrito");
  const totalCarrito = document.querySelector("#total");
  const botonVaciar = document.querySelector("#vaciar-carrito");

  let carrito = [];

  const muffins = [ 
    { id: "muffin1", nombre: "frutilla Sprinkle", categoria: "frutilla", precio: 6000, imagen: "rosaa1.png" }, 
    { id: "muffin2", nombre: "vainilla Sprinkle", categoria: "vainilla", precio: 6000, imagen: "rosaa2.png" }, 
    { id: "muffin3", nombre: "puro chocolate", categoria: "chocolate", precio: 6000, imagen: "rosaa3.png" },
    { id: "muffin4", nombre: "vainilla top frutilla", categoria: "vainilla", precio: 6000, imagen: "rosaa4.png" },
    { id: "muffin5", nombre: "vainilla chips chocolate", categoria: "vainilla", precio: 5100, imagen: "muffin5.png" }, 
    { id: "muffin6", nombre: "dark chocolate", categoria: "chocolate", precio: 7000, imagen: "muffin6.png" }, 
    { id: "muffin7", nombre: "chocolate oreo", categoria: "chocolate", precio: 6800, imagen: "muffin7.png" }, 
    { id: "muffin9", nombre: "frutilla red velvet", categoria: "red velvet", precio: 7800, imagen: "muffin9.png" }, 
    { id: "muffin10", nombre: "red velvet frambueza", categoria: "red velvet", precio: 8000, imagen: "muffin10.png" },
    { id: "muffin11", nombre: "vainilla top vainilla", categoria: "vainilla", precio: 6000, imagen: "muffin11.png" }, 
    { id: "muffin12", nombre: "vainilla limon", categoria: "vainilla", precio: 7500, imagen: "muffin12.png" } 
  ];


 
  function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }

  function cargarCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");

    if (carritoGuardado) {
      carrito = JSON.parse(carritoGuardado);

      carrito = carrito.map(prod => ({
        ...prod,
        cantidad: prod.cantidad ? prod.cantidad : 1
      }));

      mostrarCarrito();
    }
  }

 
  function renderizarMuffins(lista) {
    contenedorMuffins.innerHTML = "";

    lista.forEach(muffin => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
       <img src="assets/${muffin.imagen}" alt="${muffin.nombre}">
        <h3>${muffin.nombre}</h3>
        <p>Precio: $${muffin.precio}</p>
       <button>Agregar al carrito</button>
`;

      const boton = card.querySelector("button");
      boton.addEventListener("click", () => agregarAlCarrito(muffin));

      contenedorMuffins.appendChild(card);
    });
  }

 
  function agregarAlCarrito(muffin) {
    const productoExistente = carrito.find(item => item.id === muffin.id);

    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      carrito.push({ ...muffin, cantidad: 1 });
    }

    guardarCarrito();
    mostrarCarrito();

    Swal.fire({
      title: "¡Agregado al carrito!",
      text: muffin.nombre,
      icon: "success",
      timer: 1500,
      showConfirmButton: false
    });
  }

  function mostrarCarrito() {
    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
      listaCarrito.innerHTML = "<p>El carrito está vacío 🛒</p>";
      totalCarrito.textContent = "Total: $0";
      return;
    }

    carrito.forEach(prod => {
      const item = document.createElement("p");
      item.textContent = `${prod.nombre} x${prod.cantidad} - $${prod.precio * prod.cantidad}`;
      listaCarrito.appendChild(item);
    });

    calcularTotal();
  }

  function calcularTotal() {
    const total = carrito.reduce(
      (acc, prod) => acc + prod.precio * prod.cantidad,
      0
    );
    totalCarrito.textContent = `Total: $${total}`;
  }

  botonVaciar.addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();

   
    Swal.fire({
      title: "Carrito vacío",
      text: "El carrito fue vaciado correctamente",
      icon: "info",
      confirmButtonText: "OK"
    });
  });

 
  iconoCarrito.addEventListener("click", () => {
    contenedorCarrito.style.display =
      contenedorCarrito.style.display === "block" ? "none" : "block";
  });


  renderizarMuffins(muffins);
  cargarCarrito();

});