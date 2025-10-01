function correrTexto() {
  const texto = document.getElementById("texto-explicacao");
  texto.style.position = "relative";
  let pos = 0;

  const intervalo = setInterval(() => {
    pos += 2;
    texto.style.left = pos + "px";
    if (pos > window.innerWidth) {
      clearInterval(intervalo);
      texto.style.left = "0px";
    }
  }, 30);
}
