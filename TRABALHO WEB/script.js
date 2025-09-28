/* Nome: Nome: Pedro Cabral Paisano
   RA: 2025001413 */

// Fazendo o funcionamento do botão
const botaoTopo = document.getElementById("botaoTopo");

// mostra ou esconde o botão "voltar ao topo" de acordo com o scroll

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    botaoTopo.classList.add("mostrar");
  } else {
    botaoTopo.classList.remove("mostrar");
  }
});

//rolagem suave
botaoTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
//término do funcionamento do botão

// boas-vindas dinâmico no header
const hora = new Date().getHours();
let boasVindas;
if (hora < 12) boasVindas = "Bom dia, aventureiro!";
else if (hora < 18) boasVindas = "Boa tarde, pronto para explorar?";
else boasVindas = "Boa noite, aproveite as trilhas!";

const boasVindasDiv = document.getElementById("boasVindas");
if (boasVindasDiv) {
  boasVindasDiv.innerText = boasVindas;
}

//função de filtragem de dificuldade na aba de trilhas
function filtrar(dificuldade, botaoClicado) {
  const trilhas = document.querySelectorAll(".item");
  trilhas.forEach((trilha) => {
    const nivel = trilha.dataset.dificuldade;
    if (dificuldade === "Todas" || nivel === dificuldade) {
      trilha.style.display = "block";
    } else {
      trilha.style.display = "none";
    }
  });

  // Remove a classe ativo de todos os botões
  const botoes = document.querySelectorAll(".filtros button");
  botoes.forEach((botao) => botao.classList.remove("ativo"));

  // Adiciona a classe ativo apenas no botão clicado
  botaoClicado.classList.add("ativo");
}

//funcionamento da expansão de detalhes
document.querySelectorAll(".toggle").forEach((botao) => {
  botao.addEventListener("click", () => {
    const detalhes = botao.previousElementSibling;
    detalhes.classList.toggle("ativo");
    botao.textContent = detalhes.classList.contains("ativo")
      ? "Ver menos"
      : "Ver mais";
  });
});
