import readlinesync = require('readline-sync');
import { Jogo } from "./src/models/Jogo";

export function main() {

    let opcao: number;

    const jogo: Jogo = new Jogo("The Witcher 3", 99.90, 1, "RPG");
    jogo.exibirDetalhes();


    while (true) {
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Kevin Games Store                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Novo Jogo                  ");
        console.log("            2 - Listar todos os Jogos                ");
        console.log("            3 - Buscar Jogo por Nome                 ");
        console.log("            4 - Editar um Jogo                       ");
        console.log("            5 - Deletar um Jogo                      ");
        console.log("            6 - Adicionar Jogo ao Carrinho           ");
        console.log("            7 - Remover Jogo do Carrinho             ");
        console.log("            8 - Listar Itens do Carrinho             ");
        console.log("            9 - Finalizar Compra                     ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        
        opcao = readlinesync.questionInt("Escolha a opcao desejada: ");

        if (opcao === 0) {
            console.log("Agradecemos a preferencia. Volte sempre!");
            break;
        }

        switch (opcao) {
            case 1:
                console.log("Cadastrar Novo Jogo");
                break;
            case 2:
                console.log("Listar todos os Jogos");
                break;
            case 3:
                console.log("Buscar Jogo por Nome");
                break;
            case 4:
                console.log("Editar Jogo por Nome");
                break;
            case 5:
                console.log("Deletar Jogo por Nome");
                break;
            case 6:
                console.log("Comprar Jogos");
                break;
            default:
                console.log("Opcao invalida! Tente novamente.");
        }
    }
}

export function sobre(): void {
    console.log("\n*****************************************************************************************************");
    console.log("Desenvolvido por: Kevin Souza");
    console.log("Generation Brasil - generation@generation.org");
    console.log("https://github.com/KevinTSouza/conta_bancaria");
    console.log("*****************************************************************************************************");
}

main();