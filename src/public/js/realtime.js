const socket = io()
const ul = document.getElementById("listaProductos")
function renderizar(lista) {
  ul.innerHTML = ""
  lista.forEach(p => {
    const li = document.createElement("li")
    li.textContent = `${p.id} • ${p.nombre} • $${p.precio}`
    ul.appendChild(li)
  })
}
socket.on("productos:lista", renderizar)
const formCrear = document.getElementById("formCrear")
formCrear.addEventListener("submit", e => {
  e.preventDefault()
  const nombre = document.getElementById("nombre").value
  const precio = document.getElementById("precio").value
  socket.emit("producto:crear", { nombre, precio })
  formCrear.reset()
})
const formEliminar = document.getElementById("formEliminar")
formEliminar.addEventListener("submit", e => {
  e.preventDefault()
  const idProducto = document.getElementById("idProducto").value
  socket.emit("producto:eliminar", Number(idProducto))
  formEliminar.reset()
})
