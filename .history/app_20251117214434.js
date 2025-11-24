function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  
  if (seleccionado) {
      const resultado = document.getElementById("contenedor");
      

  } else {
    console.log("No has seleccionado ningún número");
  }
}
