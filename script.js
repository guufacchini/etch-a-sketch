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

const botao = document.querySelector("#nova-grade");
botao.addEventListener("click", () => {
  const tamanho = Number(prompt("Quantos quadrados por lado? (máximo 100)"));
  if(tamanho > 100 || tamanho < 0 || isNaN(tamanho)){
    alert("Digite um numero de 1 a 100!");
    return;
  }
  
  container.textContent = "";
  criarGrade(tamanho);
});
