function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  
  if (seleccionado) {
      const resultado = document.getElementById("contenedor");
      resultado.innerHTML = `Has seleccionado el número ${seleccionado.value} of 5`;

  } else {
    console.log("No has seleccionado ningún número");
  }
}
