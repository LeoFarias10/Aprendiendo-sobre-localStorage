document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputText");
  const button = document.getElementById("buttonText");

  button.addEventListener("click", () => {
    const texto = input.value.trim();

    if (texto === "") {
      alert("Por favor, escribe algo antes de guardar.");
      return;
    }
    localStorage.setItem("miTexto", texto);
    alert("Texto guardado correctamente.");
    input.value = ""; 
  });
});
