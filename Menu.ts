import readlinesync = require('readline-sync');

export function main() {

    let opcao: number;

    while (true) {
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                Kevin Games Store                    ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("              1 - Cadastrar Novo Jogo                ");
        console.log("              2 - Listar todos os Jogos              ");
        console.log("              3 - Buscar Jogo por Nome               ");
        console.log("              4 - Editar Jogo por Nome               ");
        console.log("              5 - Deletar Jogo por Nome              ");
        console.log("              6 - Comprar Jogos                      ");
        console.log("              0 - Sair                               ");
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