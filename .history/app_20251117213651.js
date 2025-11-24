function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  let resultado = document.getElementById("contenedor");

    if (seleccionado) {
    resultado("Número seleccionado:", seleccionado.value);
  } else {
    console.log("No has seleccionado ningún número");
  }
}
