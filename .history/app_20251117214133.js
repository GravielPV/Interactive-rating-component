function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado || resultado) {
    resultado.innerHTML = "You selected " + seleccionado.value + " out of 5";


  } else if (!resultado) {
    console.log("Elemento 'contenedor' no encontrado");
  } else {
    console.log("No has seleccionado ningún número");
  }
}
