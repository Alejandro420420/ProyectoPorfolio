function abrirModal(id) {
  document.getElementById("modal-" + id).style.display = "block";
}

function cerrarModal(id) {
  document.getElementById("modal-" + id).style.display = "none";
}

// Cerrar modal si el usuario hace clic fuera del contenido
window.onclick = function(event) {
  const modales = document.querySelectorAll(".modal");
  modales.forEach(modal => {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
}
function mostrarInfo() {
  document.querySelectorAll('.proyecto').forEach(proyecto => {
    proyecto.classList.add('expandido');
  });
}