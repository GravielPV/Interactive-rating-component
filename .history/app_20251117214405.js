function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado) {
    const valor = seleccionado.value;
    

  } else {
    console.log("No has seleccionado ningún número");
  }
}
