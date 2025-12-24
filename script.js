let cardContainer = document.querySelector(".card-container");
let dados = [];

async function iniciarBusca() {
    let termo = document.querySelector("input").value.toLowerCase();
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    
    let resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termo) || 
        dado.descricao.toLowerCase().includes(termo)
    );
    renderizarCards(resultados);
}
function renderizarCards(dados) {
    cardContainer.innerHTML = "";
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
         <h2>${dado.nome}</h2>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">NotebookLM</a>
            `
        cardContainer.appendChild(article);
    }
}
