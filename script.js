const API_KEY = "1c97d32b";
const API_URL = "https://www.omdbapi.com/";
const form = document.getElementById("form-busca");
const campo = document.getElementById("campo-busca");
const mensagem = document.getElementById("mensagem");
const resultados = document.getElementById("resultados");
// Roda quando o usuário clica em "Buscar" ou aperta Enter
form.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar (comportamento padrão do form)

  const termo = campo.value.trim(); // pega o texto e remove espaços extras
  if (termo) {
    buscarFilmes(termo);
  }
});

// "async" permite usar "await", que espera a resposta sem travar a página
async function buscarFilmes(termo) {
  mensagem.textContent = "Carregando...";
  resultados.innerHTML = ""; // limpa os resultados anteriores

  try {
    // encodeURIComponent trata espaços e acentos para virarem parte segura da URL
    const url = `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(termo)}`;

    // Aqui acontece o Ajax: o navegador pede os dados ao servidor em segundo plano
    const resposta = await fetch(url);

    // Verifica se o servidor respondeu com sucesso (status 200-299)
    if (!resposta.ok) {
      throw new Error("Erro de conexão com o servidor.");
    }

    // Converte o texto recebido (JSON) em um objeto JavaScript
    const dados = await resposta.json();

    // A OMDb devolve Response === "False" quando não acha nada
    if (dados.Response === "False") {
      mensagem.textContent = "Nenhum filme encontrado.";
      return;
    }

    mensagem.textContent = ""; // limpa o "Carregando..."
    mostrarFilmes(dados.Search); // dados.Search é a lista de filmes
  } catch (erro) {
    // Cai aqui se a internet falhar ou algo der errado acima
    mensagem.textContent = "Ocorreu um erro: " + erro.message;
  }
}

// ===== 5. EXIBIÇÃO DOS RESULTADOS =====
// Cria um cartão HTML para cada filme e coloca na tela
function mostrarFilmes(filmes) {
  filmes.forEach(function (filme) {
    // Alguns filmes não têm pôster ("N/A"), então usamos uma imagem reserva
    const poster = filme.Poster !== "N/A"
      ? filme.Poster
      : "https://via.placeholder.com/180x270?text=Sem+poster";

    const cartao = document.createElement("article"); // cria o elemento
    cartao.classList.add("cartao");                   // aplica o estilo do CSS

    cartao.innerHTML = `
      <img src="${poster}" alt="Pôster de ${filme.Title}">
      <div class="info">
        <h3>${filme.Title}</h3>
        <p>${filme.Year}</p>
      </div>
    `;

    resultados.appendChild(cartao); // adiciona o cartão dentro da grade
  });
}
