document.addEventListener("DOMContentLoaded", () => {
  const span = document.getElementById("data");

  const textoGuardado = localStorage.getItem("miTexto");
  if (textoGuardado) {
    span.textContent = textoGuardado;
  } else {
    span.textContent = "No hay datos guardados.";
  }
});
