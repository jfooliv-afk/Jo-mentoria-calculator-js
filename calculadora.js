// Função para adicionar valores ao display
function adicionar(valor) {
  document.getElementById("display").value += valor;
}

// Função para calcular o resultado
function calcular() {
  try {
    let expressao = document.getElementById("display").value;
    let resultado = eval(expressao); // avalia a expressão matemática
    document.getElementById("display").value = resultado;

    // Adiciona ao histórico
    adicionarHistorico(expressao + " = " + resultado);
  } catch (e) {
    document.getElementById("display").value = "Erro";
  }
}

// Função para limpar o display
function limpar() {
  document.getElementById("display").value = "";
}

// Função para adicionar ao histórico
function adicionarHistorico(operacao) {
  let historico = document.getElementById("historico");
  let item = document.createElement("p");
  item.textContent = operacao;
  historico.appendChild(item);
}
