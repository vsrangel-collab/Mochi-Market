//======NOMBRE: VALERIA SHADEN RANGEL RUBIO===============//
//======ASIGNATURA:PROG. Y DISEÑO DE APP==================//


// ESTE ARCHIVO CONTIENE EL CODIGO DE JAVASSCRIPT DEL PROYECTO
// MOCHI MARKET, QUE ES UN DESARROLLO WEB PARA UNA VENTA
// DE SNACKS COREANOS Y JAPONESES JUNTO CON LA MERCH OFICIAL
// DE LA TIENDA.



const carouselTrack = document.getElementById('carouselTrack');
const slides = document.querySelectorAll('.carousel-slide');
const prevButton = document.getElementById('carouselPrev');
const nextButton = document.getElementById('carouselNext');
const dotsContainer = document.getElementById('carouselDots');




let currentSlide = 0;
let autoPlay;


slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");


    if (index === 0) {
        dot.classList.add("active");
    }


    dot.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
        restartAutoPlay();
    });


    dotsContainer.appendChild(dot);
});


const dots = document.querySelectorAll(".carousel-dot");


function updateCarousel() {
    carouselTrack.style.transform =`translateX(-${currentSlide * 100}%) `;


    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentSlide);
    });
}


function nextSlide() {
    currentSlide++;


    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }


    updateCarousel();
}


function previousSlide() {
    currentSlide--;


    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }


    updateCarousel();
}


nextButton.addEventListener("click", () => {
    nextSlide();
    restartAutoPlay();
});


prevButton.addEventListener("click", () => {
    previousSlide();
    restartAutoPlay();
});


function startAutoPlay() {
    autoPlay = setInterval(nextSlide, 4000);
}


function restartAutoPlay() {
    clearInterval(autoPlay);
    startAutoPlay();
}


startAutoPlay();
 // CLASIFICADOR DE PRODUCTOS//

const menumochimarket = [
  {
    id: 1,
    nombre: "Strawberry Mochi (Mochi de fresa)",
    categoria: "Snack coreano",
    image: "img/mochi coreano fresa.jpeg",
    etiqueta: "NUEVO",
    descripcion: "Mochi coreano de fresa, suave y esponjoso, con una cubierta rosa de arroz y un dulce relleno de fresa.",
    precio: 25
  },
  {
    id: 2,
    nombre: "Energy Choco Milk (Leche de chocolate coreana)",
    categoria: "Snack coreano",
    image: "img/bebida 2.jpeg",
    etiqueta: "Bebidas coreanas",
    descripcion: "Bebida coreana de leche con chocolate, sabor dulce y textura cremosa.",
    precio: 100
  },
  {
    id: 3,
    nombre: "Bungeoppang Choco Crunch (Pan coreano de chocolate)",
    categoria: "Snack coreano",
    etiqueta: "Dulces Coreanos",
    image: "img/snack 2.jpeg",
    descripcion: "Pan dulce coreano en forma de pez, crujiente por fuera y relleno de chocolate cremoso.",
    precio: 115
  },
  {
    id: 4,
    nombre: "Lotte Malang Cow (Malvaviscos de fresa)",
    categoria: "Snack coreano",
    etiqueta: "Dulces Coreanos",
    image: "img/snack 3.jpeg",
    descripcion: "Dulces suaves y esponjosos con sabor a fresa y una textura ligera.",
    precio: 30
  },
  {
    id: 5,
    nombre: "Chum Churum Peach (Soju de durazno)",
    categoria: "Snack coreano",
    etiqueta: "Bebida coreana",
    image: "img/bebida 3 soju.jpeg",
    descripcion: "Bebida coreana sabor durazno, con un toque dulce y afrutado.",
    precio: 120
  },
  {
    id: 6,
    nombre: "Yopokki Sweet & Spicy (Pasteles de arroz coreanos) y Samyang Buldak Carbonara",
    categoria: "Snack coreano",
    etiqueta: "Buldak Extra",
    image: "img/snack coreano 10.jpeg",
    descripcion: "Pasteles de arroz suaves y masticables bañados en una salsa dulce y picante, y fideos instantáneos con salsa cremosa de carbonara y un toque picante.",
    precio: 200
  },
  {
    id: 7,
    nombre: "OTOKI RAMEN JIN",
    categoria: "Snack coreano",
    etiqueta: "NUEVO -30%",
    image: "img/Ramen Jin snack.jpeg",
    descripcion: "Fideos suaves instantáneos con salsa cremosa.",
    precio: 150
  },

  {
    id: 8,
    nombre: "Drinkable Konjac Jelly",
    categoria: "Snack coreano",
    etiqueta: "NUEVO -10%",
    image: "img/bebida 7.jpeg",
    descripcion: "Bebida en baja calorias .",
    precio: 47
  },

  {
    id: 9,
    nombre: "MUJI Chocolate Coated Strawberry (Fresas cubiertas de chocolate)",
    categoria: "Snack japonés",
    image: "img/snack japones 1.jpeg",
    etiqueta: "Dulces japoneses",
    descripcion: "Fresas liofilizadas cubiertas de una deliciosa capa de chocolate.",
    precio: 25
  },

  {
    id: 10,
    nombre: "Tohato Caramel Cora",
    categoria: "Snack japonés",
    image: "img/snack japonesss.jpeg",
    etiqueta: "NUEVO -10%",
    descripcion: "Papas.",
    precio: 25
  },

  {
    id: 11,
    nombre: "Sayuri Nigori Sake",
    categoria: "Snack japonés",
    image: "img/sayuri bebida.jpeg",
    etiqueta: "NUEVO",
    descripcion: "Bebida japonesa de arroz, suave y ligeramente dulce, con textura cremosa.",
    precio: 100
  },
  {
    id: 12,
    nombre: "Masuya Onigiri Senbei (Galletas de arroz)",
    categoria: "Snack japonés",
    image: "img/snack Senbei.jpeg",
    etiqueta: "Snack salado",
    descripcion: "Crujientes galletas de arroz japonesas con sabor a ciruela y shiso.",
    precio: 45
  },
  {
    id: 13,
    nombre: "Bibigo Korea Royal Court Dumpling ",
    categoria: "Snack coreano",
    image: "img/snack 7.jpeg",
    etiqueta: "Dulces Coreanos",
    descripcion: "Dulces dumplings, esponjosos y ricos",
    precio: 30
  },
  {
    id: 14,
    nombre: "Morinaga Hi-Chew (Caramelos masticables)",
    categoria: "Snack japonés",
    image: "img/snack Hi-Chew japones.jpeg",
    etiqueta: "NUEVO",
    descripcion: "Caramelos suaves y masticables con sabores frutales como fresa, mango, manzana y durazno.",
    precio: 120
  },
  {
    id: 15,
    nombre: "Strawberry Sandwich (Sándwich japonés de fresa)",
    categoria: "Snack japonés",
    image: "img/snack japones 2.jpeg",
    etiqueta: "Postres japoneses",
    descripcion: "Pan suave relleno de fresas frescas, crema pastelera y crema batida.",
    precio: 200
  },
  {
    id: 16,
    nombre: "Mochi Market Mug (Taza oficial)",
    categoria: "Merch",
    image: "img/MOCHI MARKET TAZA OFICIAL.jpeg",
    etiqueta: "Accesorios",
    descripcion: "Taza de cerámica color crema con diseño de mochi de fresa y el logo de Mochi Market.",
    precio: 125
  },
  {
    id: 17,
    nombre: "Mochi Market Thermo (Termo oficial)",
    categoria: "Merch",
    image: "img/MOCHI MARKET TERMO OFICIAL.jpeg",
    etiqueta: "Accesorios",
    descripcion: "Botella reutilizable color crema con tapa rosa, asa para transportar y diseño de mochi de fresa con el logo de Mochi Market.",
    precio: 100
  },
  {
    id: 18,
    nombre: "Mochi Market Tote Bag (Bolsa oficial)",
    categoria: "Merch",
    image: "img/MOCHI MARKET TOTEBAG OFICIAL.jpeg",
    etiqueta: "Accesorios",
    descripcion: "Bolsa de tela color crema con asas largas, diseño del logo de Mochi Market en tonos rosa y morado y detalles decorativos de flores.",
    precio: 100
  },
  {
    id: 19,
    nombre: "Mochi Market Hoodie (Sudadera oficial)",
    categoria: "Merch",
    image: "img/MOCHI MARKET SUDADERA OFICIAL.jpeg",
    etiqueta: "Accesorios",
    descripcion: "Sudadera crema con capucha, logo de Mochi Market al frente e ilustraciones kawaii de dulces japoneses en la parte trasera.",
    precio: 150
  }
];


  // Filtro

  
const gridProductos = document.getElementById("menumochimarket-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");

const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-menumochimarket");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");

let carrito = [];
let categoriaActual = "todos";

// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;

  const productosFiltrados =
    categoria === "todos"
      ? menumochimarket
      : menumochimarket.filter((item) => item.categoria === categoria);

  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }

  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/remolacha_hamburger.jpg";

      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });

    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");

    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});

// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}

function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}

function agregarAlCarrito(idProducto) {
  const producto = menumochimarket.find((item) => item.id === idProducto);
  if (!producto) return;

  const existente = carrito.find((item) => item.id === idProducto);

  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/remolacha_hamburger.jpg",
      cantidad: 1
    });
  }

  actualizarCarritoUI();
  abrirCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }

  actualizarCarritoUI();
}

function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}

function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);

  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `${totalPrecio} MXN`;

  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }

  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);

if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}

if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }

    alert(`¡Gracias por tu pedido! Total a pagar: ${cartTotal.textContent}`);

    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}

// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);
