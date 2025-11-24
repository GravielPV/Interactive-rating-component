function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");
  
  if (seleccionado) {
      resultado.innerHTML = `<div><h3>Has seleccionado el número ${seleccionado.value}</h3>`;

  } else {
    console.log("No has seleccionado ningún número");
  }
}
