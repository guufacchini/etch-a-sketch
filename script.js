const container = document.querySelector("#container");
function criarGrade(tamanho) {
    const lado = 960 / tamanho;
  for (let i = 0; i < tamanho * tamanho; i++) {
    const quadrado = document.createElement("div");
    quadrado.classList.add("square");
    quadrado.style.width = lado + "px";
    quadrado.style.height = lado + "px";

    quadrado.addEventListener("mouseenter", () => {
      quadrado.style.background = "black";
    });
    container.appendChild(quadrado);
  }
}
criarGrade(16);
