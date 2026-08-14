// =========================================================
// COSMOS — JavaScript nativo
// 1. Carrega fotografias reais das missões espaciais.
// 2. Mantém os SVGs locais como fallback caso a internet
//    não esteja disponível.
// 3. Cria e controla o botão "Voltar ao topo".
// =========================================================

const fotosReais = {
    mercurio: "https://commons.wikimedia.org/wiki/Special:FilePath/MESSENGER%20Mercury%20%2829972813016%29.jpg",
    venus: "https://commons.wikimedia.org/wiki/Special:FilePath/Venus%20from%20Mariner%2010.jpg",
    terra: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Blue%20Marble.jpg",
    marte: "https://commons.wikimedia.org/wiki/Special:FilePath/MARS-Viking.jpg",
    jupiter: "https://commons.wikimedia.org/wiki/Special:FilePath/Great%20Red%20Spot%20of%20Jupiter.jpg",
    saturno: "https://commons.wikimedia.org/wiki/Special:FilePath/Saturn%20as%20Seen%20by%20Cassini%20%28opo0418g%29.jpg",
    urano: "https://commons.wikimedia.org/wiki/Special:FilePath/Uranus%20from%20Voyager%202%20%281986%29.jpg",
    netuno: "https://commons.wikimedia.org/wiki/Special:FilePath/Imagen%20de%20Neptuno%20por%20el%20Voyager%202.jpg"
};

// Troca as ilustrações locais pelas fotografias reais.
// O src original fica guardado para recuperar a imagem caso necessário.
document.querySelectorAll("img[data-planeta]").forEach((imagem) => {
    const planeta = imagem.dataset.planeta;
    const imagemLocal = imagem.getAttribute("src");

    imagem.dataset.fallback = imagemLocal;

    imagem.addEventListener("error", () => {
        if (imagem.getAttribute("src") !== imagem.dataset.fallback) {
            imagem.src = imagem.dataset.fallback;
        }
    });

    if (fotosReais[planeta]) {
        imagem.src = fotosReais[planeta];
    }
});

// Criação do botão exclusivamente pelo JavaScript.
const botaoTopo = document.createElement("button");

botaoTopo.textContent = "↑";
botaoTopo.classList.add("botao-topo");
botaoTopo.setAttribute("aria-label", "Voltar ao topo da página");
botaoTopo.setAttribute("title", "Voltar ao topo");

document.body.appendChild(botaoTopo);

// Mostra o botão depois que a página for rolada.
window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
        botaoTopo.classList.add("visivel");
    } else {
        botaoTopo.classList.remove("visivel");
    }
});

// Volta ao início da página com deslocamento suave.
botaoTopo.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
