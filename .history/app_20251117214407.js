function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado) {
    const valor = seleccionado.value;
    console.log("Has seleccionado el número: " + valor);

  } else {
    console.log("No has seleccionado ningún número");
  }
}
