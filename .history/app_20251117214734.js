function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  
  if (seleccionado) {
      const resultado = document.getElementById("contenedor");
      resultado.innerHTML = `<h2>Has seleccionado el número ${seleccionado.value}</h2>`;

  } else {
    console.log("No has seleccionado ningún número");
  }
}
