const btnCadastrar = document.getElementById("btnCadastrar");
const inputNome = document.getElementById("inputNome");
const inputData = document.getElementById("inputData");
const lista = document.getElementById("lista");
const mensagem = document.getElementById("mensagem");

const eventos = [
  { id: 0, nome: "Festa Inverno Criativo", data: "03/07/2026" },
  { id: 1, nome: "Festival Santos Café", data: "09/07/2026" },
  { id: 2, nome: "Primavera Criativa", data: "26/09/2026" },
  { id: 3, nome: "Festival da Cultura Caiçara", data: "28/11/2026" }
];

let id = 4;

function renderizarEventos() {
  lista.textContent = "";

  for (let i = 0; i < eventos.length; i++) {
    const evento = eventos[i];
    const cartao = document.createElement("article");
    const nome = document.createElement("h3");
    const data = document.createElement("p");
    const rodape = document.createElement("footer");
    const remover = document.createElement("button");

    nome.textContent = evento.nome;
    data.textContent = evento.data;
    remover.type = "button";
    remover.textContent = "Remover";
    remover.setAttribute("aria-label", "Remover " + evento.nome);

    remover.addEventListener("click", function () {
      const indice = eventos.findIndex(function (item) {
        return item.id === evento.id;
      });
      if (indice === -1) return;

      eventos.splice(indice, 1);
      renderizarEventos();
      mensagem.textContent = "Evento removido: " + evento.nome + ".";
    });

    rodape.appendChild(remover);
    cartao.appendChild(nome);
    cartao.appendChild(data);
    cartao.appendChild(rodape);
    lista.appendChild(cartao);
  }

  if (eventos.length === 0) {
    const aviso = document.createElement("aside");
    aviso.textContent = "Nenhum evento cadastrado.";
    lista.appendChild(aviso);
  }
}

function formatarData(valor, apagando) {
  const digitos = valor.replace(/\D/g, "");
  const dia = digitos.slice(0, 2);
  const mes = digitos.slice(2, 4);
  const ano = digitos.slice(4);

  if (digitos.length < 2 || (apagando && digitos.length === 2)) return dia;
  if (digitos.length < 4 || (apagando && digitos.length === 4)) return dia + "/" + mes;
  return dia + "/" + mes + "/" + ano;
}

function dataValida(valor) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(valor)) return false;

  const [dia, mes, ano] = valor.split("/").map(Number);
  if (ano < 1 || mes < 1 || mes > 12 || dia < 1) return false;

  const bissexto = ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0);
  const diasPorMes = [31, bissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return dia <= diasPorMes[mes - 1];
}

inputData.addEventListener("input", function (evento) {
  const valor = inputData.value;
  const digitos = valor.replace(/\D/g, "");

  // Um texto colado com dígitos a mais não deve virar outra data.
  if (digitos.length > 8) {
    inputData.value = "";
    inputData.setAttribute("aria-invalid", "true");
    mensagem.textContent = "Use 8 números no formato DD/MM/AAAA.";
    return;
  }

  const apagando = (evento.inputType || "").startsWith("delete");
  const posicao = inputData.selectionStart;
  const formatado = formatarData(valor, apagando);
  inputData.value = formatado;
  if (posicao !== null && posicao < valor.length) {
    const antes = valor.slice(0, posicao).replace(/\D/g, "").length;
    let cursor = 0;
    let contagem = 0;
    while (cursor < formatado.length && contagem < antes) {
      if (formatado[cursor] !== "/") contagem++;
      cursor++;
    }
    if (formatado[cursor] === "/" && !apagando) cursor++;
    inputData.setSelectionRange(cursor, cursor);
  }
  if (inputData.hasAttribute("aria-invalid")) {
    inputData.removeAttribute("aria-invalid");
    mensagem.textContent = "";
  }
});

btnCadastrar.addEventListener("click", function () {
  const nome = inputNome.value.trim();
  const data = inputData.value.trim();

  if (nome === "" || data === "") {
    mensagem.textContent = "Preencha o nome e a data do evento.";
    if (nome === "") {
      inputNome.focus();
    } else {
      inputData.focus();
    }
    return;
  }

  if (!dataValida(data)) {
    mensagem.textContent = "Digite uma data válida no formato DD/MM/AAAA.";
    inputData.setAttribute("aria-invalid", "true");
    inputData.focus();
    return;
  }

  inputData.removeAttribute("aria-invalid");
  const nomeFormatado = nome.charAt(0).toLocaleUpperCase("pt-BR") + nome.slice(1);
  eventos.push({ id: id, nome: nomeFormatado, data: data });
  id++;
  inputNome.value = "";
  inputData.value = "";
  renderizarEventos();
  mensagem.textContent = "Evento cadastrado: " + nomeFormatado + ".";
  inputNome.focus();
});

renderizarEventos();
