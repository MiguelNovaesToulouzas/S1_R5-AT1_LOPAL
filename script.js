let soma = 0;
let total = 0;
let numero;

do {
  let inicio = prompt("Digite um número (0 para sair):");
  if (inicio === null) {
    break;
  }
  numero = Number(inicio);
  if (numero === 0) {
    break;
  }
  if (isNaN(numero)) {
    alert("Digite um número válido.");
  } else {
    soma += numero;
    total++;
  }
} while (true);

if (total > 0) {
  let media = soma / total;
  alert(`Quantidade de números digitados: ${total} ; Soma total: ${soma} ; Média: ${media}`);
} else {
  alert("Nenhum número foi digitado.");
}
