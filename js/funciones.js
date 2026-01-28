const catalogo = document.getElementById("gridSesiones");
let carrito = [];
let sesiones = [];
cargarSesiones();

const buscarSesion = id => sesiones.find(s => s.id === id);

export async function cargarSesiones() {
  try {
    const response = await fetch("data/sesiones.json");
    if (!response.ok) throw new Error("Error al cargar");
    sesiones = await response.json();
    console.log("Datos cargados correctamente:");
  } catch (error) {
    console.error("Error:", error);
  }
}

export function mostrarSesiones() {
  catalogo.innerHTML = "";
  if (!sesiones.length) {
    const listaSesiones = document.createElement("div");
    listaSesiones.innerHTML = `
        <h4 style="color: red;">No hay sesiones disponibles</h4>
    `;
    catalogo.appendChild(listaSesiones);
    return;
  }
  sesiones.forEach((e) => {
    pintarSesiones(e);
  });
}

function pintarSesiones(sesion) {
  const listaSesiones = document.createElement("div");
  listaSesiones.classList.add("card-sesion");
  listaSesiones.innerHTML = `
        <img src="${sesion.imagen}" alt="${sesion.nombre}" />
        <h4>${sesion.id}.${sesion.nombre}</h4>
        <p class="price">$${sesion.precio}</p>
        <button class="btn-add" data-id="${sesion.id}">Añadir al carrito</button>
    `;
  catalogo.appendChild(listaSesiones);
}

export function pintarCarrito(carrito) {
    const ulCarrito = document.getElementById("listaCarrito");
    const txtUnidades = document.getElementById("txtUnidades");
    const txtTotal = document.getElementById("txtTotal");

    ulCarrito.innerHTML = "";
    let tUnidades = 0;
    let tImporte = 0;

    if (carrito.length === 0) {
        const liVacio = document.createElement("li");
        liVacio.textContent = "El carrito está vacío.";
        ulCarrito.appendChild(liVacio);
        
        txtUnidades.textContent = "0 ud";
        txtTotal.textContent = "0.00 €";
    } else {
        for (const c of carrito) {
            const li = document.createElement("li");
            li.innerHTML = `${c.nombre} - ${c.cantidad} uds - ${c.total.toFixed(2)}€ 
            <button class="btnSumar" data-id="${c.id}">+</button>
            <button class="btnRestar" data-id="${c.id}">-</button>`;
            ulCarrito.appendChild(li);
            tUnidades += c.cantidad;
            tImporte += c.total; 
        }

        txtUnidades.textContent = `${tUnidades} ud`;
        txtTotal.textContent = tImporte.toFixed(2) + " €";

        ulCarrito.appendChild(document.createElement("br"));
        const btnVaciar = document.createElement("button");
        btnVaciar.textContent = "Vaciar Carrito";
        btnVaciar.id = "btnVaciar";
        ulCarrito.appendChild(btnVaciar);
    }
}

export function vaciarCarrito() {
    carrito = [];
    localStorage.removeItem("carrito"); 
    pintarCarrito(carrito);
}

export function agregarAlCarrito(id) {

    const s = buscarSesion(id);
    console.log(s);
    if(!s) return;

    const linea = carrito.find(l => l.id === id);
    if(linea){
        linea.cantidad+=1;
        linea.total = +(linea.cantidad * s.precio);
    }else{
        carrito.push({id: s.id, nombre: s.nombre, precio: s.precio, cantidad: 1, total: +s.precio});
    }

    pintarCarrito(carrito);
}

export function restarCantidad(id){
    const linea = carrito.find(l => l.id === id);
    if(linea){
        linea.cantidad-=1;
        linea.total = +(linea.cantidad * linea.precio);
        if (linea.cantidad === 0){
            carrito = carrito.filter(l => l.id !== id);
        }
    }
    pintarCarrito(carrito);
}
