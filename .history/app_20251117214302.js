function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado) {
    document.write("Gracias por calificar con un " + seleccionado.value + " de 5");



  } else {
    console.log("No has seleccionado ningún número");
  }
}
