function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");
  
  if (seleccionado) {
      resultado.innerHTML = `<h3>You selected ${seleccionado.value} out of 5</h3>
      
      `;


  } else {
    console.log("No has seleccionado ningún número");
  }
}
