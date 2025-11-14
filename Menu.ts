import readlinesync = require('readline-sync');
import { Jogo } from "./src/models/Jogo";
import { JogoConsole } from './src/models/JogoConsole';
import { JogoPC } from './src/models/JogoPC';
import { StoreController } from './src/controlller/StoreController';
import { Carrinho } from './src/models/Carrinho';
import { CarrinhoController } from './src/controlller/CarrinhoController';


export function main() {

    let jogos: StoreController = new StoreController();
    let carrinho: CarrinhoController = new CarrinhoController();
    
    let opcao, preco, plataforma, numero: number;
    let nome, genero, requisitosMinimos, requisitosRecomendados, tipoConsole: string;

    const plataformas = ["PC", "Console"];

    console.log("Contas Criadas");
    let jogo1: JogoConsole = new JogoConsole("Batman Arkham", 99.90, 2, "Console", "Caixista");
    jogos.cadastrarJogo(jogo1);
    let jogo2: JogoConsole = new JogoConsole("Far Cry 3", 69.90, 2, "Console", "Sonista");
    jogos.cadastrarJogo(jogo2); 
    let jogo3: JogoConsole = new JogoConsole("The Witcher 3", 99.90, 2, "RPG", "Caixista");
    jogos.cadastrarJogo(jogo3); 
    let jogopc1: JogoPC = new JogoPC("Elden Ring", 199.90, 1, "RPG", "PC intermediário", "Uma Nave");
    jogos.cadastrarJogo(jogopc1); 
    let jogopc2: JogoPC = new JogoPC("Stardew Valley", 29.90, 1, "Simulação", "Uma Batata", "Uma batata com Teclado");
    jogos.cadastrarJogo(jogopc2); 
    let jogopc3: JogoPC = new JogoPC("TES IV Skyrim", 99.90, 1, "RPG", "PC de entrada", "PC Intermediário");
    jogos.cadastrarJogo(jogopc3); 

    jogos.listarTodos();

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
        console.log("            4 - Editar preço de um Jogo              ");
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
            sobre();
            break;
        }

        switch (opcao) {
            case 1:
                console.log("Cadastrar novo Jogo\,");

                console.log("Digite o nome do Jogo: ");
                nome = readlinesync.question("");
                
                console.log("Digite o preço do Jogo: ");
                preco = readlinesync.questionFloat("");

                console.log("Selecione a plataforma: ")
                plataforma = readlinesync.keyInSelect(plataformas, "", {cancel: false}) +1;

                console.log("Digiete o genero do jogo: ");
                genero = readlinesync.question("");

                switch (plataforma) {
                    case 1:
                        console.log("Digite os requesitos minimos: ");
                        requisitosMinimos = readlinesync.question("");

                        console.log("Digite os requesitos recomendados: ");
                        requisitosRecomendados = readlinesync.question("");
                        jogos.cadastrarJogo(new JogoPC(nome, preco, plataforma, genero, requisitosMinimos, requisitosRecomendados))
                        break;
                    case 2:
                        console.log("Digite qual o console: ")
                        tipoConsole = readlinesync.question("");
                        jogos.cadastrarJogo(new JogoConsole(nome, preco, plataforma, genero, tipoConsole))
                        break
                }
                keyPress();
                break;

            case 2:
                console.log("\nListar todos os Jogos\n");
                jogos.listarTodos();
                keyPress();
                break;

            case 3:
                console.log("\nBuscar jogo na Store\n");

                console.log("Digite o nome do jogo: ")
                nome = readlinesync.question("")
                jogos.buscarJogo(nome);
                keyPress();
                break;

            case 4:
                console.log("\nAtualizar preço de jogos\n");

                console.log("Digite o nome do Jogo que deseja buscar: ")
                nome = readlinesync.question("");

                let jogo = jogos.buscarNoArray(nome);
                if (jogo != null) {
                    const novoPreco = readlinesync.questionFloat("Digite o novo preço do jogo: ");
                    jogos.atualizar(nome, novoPreco, jogo);
                    console.log(`O preço do jogo ${nome} foi alterado com Sucesso!!`)
                }
                keyPress();
                break;

            case 5:
                console.log("Deletar Jogo da Store");
                nome = readlinesync.question("Digite o nome do jogo que deseja deletar: ");
                jogos.deletar(nome);
                keyPress();
                break;
            case 6:
                console.log("Adicionar Jogo ao Carrinho");

                nome = readlinesync.question("Digite o nome do jogo: ");
                let jogoAdd = jogos.buscarNoArray(nome);
                if (jogoAdd != null) {
                    carrinho.adicionarItem(jogoAdd);
                }
                keyPress();
                break;
            case 7:
                console.log("Remover Jogo do Carrinho");
                nome = readlinesync.question("Digite o nome do jogo: ");
                let removeItem = carrinho.buscarNoCarrinho(nome);
                if (removeItem != null) {
                    carrinho.removerItem(nome);
                }
                keyPress();
                break;
            case 8:
                console.log("Listar Itens do Carrinho");
                carrinho.listarItens();
                keyPress();
                break;
            case 9:
                console.log("Finalizar Compra");
                carrinho.finalizarCompra()
                keyPress();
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

export function keyPress(): void {
    console.log("Pressione ENTER para continuar...");
    readlinesync.prompt();
}

main();