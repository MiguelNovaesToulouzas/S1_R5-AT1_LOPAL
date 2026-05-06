let produtos = [];
let opcao;

while (true) {
	opcao = prompt(
		"Escolha uma opção: ; 1 - Inserir produto ; 2 - Listar produtos ; 3 - Sair"
	);
	if (opcao === null) {
		// usuário cancelou ou fechou a caixa
		alert("Sistema encerrado");
		break;
	}
	switch (opcao) {
		case "1": {
			let nome = prompt("Digite o nome do produto:");
			if (nome === null) {
				// usuário cancelou o nome
				break;
			}
			produtos.push(nome);
			break;
		}
		case "2": {
			if (produtos.length === 0) {
				alert("Nenhum produto cadastrado.");
				break;
			}
			let mensagem = "Produtos cadastrados: ; ";
			for (let index = 0; index < produtos.length; index++) {
                //adiciona o nome do produto na listagem
				mensagem += `${produtos[index]}\n`;
			}
			alert(mensagem);
			break;
		}
		case "3":
			alert("Sistema encerrado");
			break;
		default:
			break;
	}
	if (opcao === "3") {
		break;
	}
}
