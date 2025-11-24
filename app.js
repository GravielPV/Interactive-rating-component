function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");
  
  if (seleccionado) {
      resultado.innerHTML = `
      <img src="images/illustration-thank-you.svg" alt="Thank you image" class="thank-you-image">
      <h3 class="selected">You selected ${seleccionado.value} out of 5</h3>
      
      <h1 class= "thank-you">Thank you!</h1>
      <p class="p2">We appreciate you taking the time to give a rating. If you ever need more support, 
      don’t hesitate to get in touch!</p>`;


  } else {
    console.log("No has seleccionado ningún número");
  }
}
