function mostrarResultado(){
    
  const seleccionado = document.querySelector('input[name="numero"]:checked');

    if (seleccionado) {
    console.log("Número seleccionado:", seleccionado.value);
  } else {
    console.log("No has seleccionado ningún número");
  }
}


}