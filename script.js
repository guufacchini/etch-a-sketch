for(let i=0; i<256;i++){
const container = document.querySelector("#container");

const quadrado = document.createElement("div");
quadrado.classList.add("square");

    quadrado.addEventListener("mouseenter", () => {
        quadrado.style.background = "black"
    });
container.appendChild(quadrado);
}