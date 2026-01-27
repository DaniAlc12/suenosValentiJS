import{cargarSesiones, mostrarSesiones,vaciarCarrito , agregarAlCarrito , restarCantidad} from "./funciones.js";

cargarSesiones();

//Boton para mostrar las sesiones
document
  .getElementById("btnSesiones")
  .addEventListener("click", mostrarSesiones);

  //Boton para agregar la sesion al carrito
const grid = document.querySelector("#gridSesiones");
grid.addEventListener("click", (ev) =>{
    const btn = ev.target.closest('button[data-id]');
    if (!btn) return;                
    const id = +btn.dataset.id;     
    agregarAlCarrito(id);
});

//Boton para vaciar el carrito al pulsar el boton
document.getElementById("listaCarrito").addEventListener("click", (ev) => {
    if (ev.target.id === "btnVaciar") {
        vaciarCarrito();
    }
});

//Botones para sumar o restar unidades de una sesion en el carrito
const sesionesCarrito = document.querySelector("#listaCarrito");
sesionesCarrito.addEventListener("click", (ev) =>{
    const btn = ev.target.closest('button[data-id]');
    if (!btn) return;                
    const id = +btn.dataset.id;     
    if (ev.target.classList.contains("btnSumar")){
        agregarAlCarrito(id);
    }else{
        restarCantidad(id);
    }
});