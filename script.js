let numTabuada = Number(prompt("Digite um número para ver a tabuada dele:"));

if (isNaN(numTabuada)) {
    Number(prompt("Insira um número realmente válido"));
} else {
    let msg = `Tabuada do ${numTabuada}: `;

    for (let i = 1; i <= 10; i++) {
        msg += `${numTabuada} x ${i} = ${numTabuada * i} ; `;
    }

    alert(msg);
}