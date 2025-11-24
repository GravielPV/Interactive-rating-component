function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado) {
    resultado.innerHTML = `
    <div class="resultado-contenedor">
      <img src="images/illustration-thank-you.svg" alt="Thank you image">
      <div class="resultado-texto">
        <p class="resultado-numero">You selected ${seleccionado.value} out of 5</p>
        <h2 class="resultado-titulo">Thank you!</h2>
        <p class="resultado-parrafo">We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to get in touch!</p>
      </div>
    </div>
  `;


  } else {
    console.log("No has seleccionado ningún número");
  }
}
