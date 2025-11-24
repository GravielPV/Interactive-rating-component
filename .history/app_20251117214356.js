function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');
  const resultado = document.getElementById("contenedor");

    if (seleccionado) {
    const valor = seleccionado.value;
    console.log("Has seleccionado el número: " + valor);
    resultado.innerHTML = `
    <div class="resultado-contenedor">
      <p class="resultado-texto">You selected ${valor} out of 5</p>
    </div>
    <div class="thank-you-contenedor">
      <h2 class="thank-you-titulo">Thank you!</h2>
      <p class="thank-you-texto">We appreciate you taking the time to give a rating. If you ever need more support, don't hesitate to get in touch!</p>
    </div>
    `;

  } else {
    console.log("No has seleccionado ningún número");
  }
}
