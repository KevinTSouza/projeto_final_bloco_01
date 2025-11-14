import { Jogo } from "../models/Jogo";
import { RepositoryJogos } from "../repository/RepositoryJogos";
import { Carrinho } from "../models/Carrinho";

export class StoreController implements RepositoryJogos {

    private listarJogos: Array<Jogo> = new Array<Jogo>();
    numero: number = 0;

    cadastrarJogo(jogo: Jogo): void {
        this.listarJogos.push(jogo);
        console.log(`Jogo "${jogo.nome}" cadastrado com sucesso!`);
    }

    listarTodos(): void {
        for (let jogo of this.listarJogos) {
            jogo.exibirDetalhes();
        }
    }

    buscarJogo(nome: string): void {
        const jogoEncontrado = this.listarJogos.find(jogo => jogo.nome === nome);
        if (jogoEncontrado) {
            jogoEncontrado.exibirDetalhes();
        } else {
            console.log(`Jogo "${nome}" não encontrado.`);
        }
    }
/*
    atualizar(jogo: Jogo): void {
        let buscarJogo = this.buscarNoArray(jogo.nome);
        if (buscarJogo != null) {
            this.listarJogos[this.listarJogos.indexOf(buscarJogo)] = jogo;
            console.log("O jogo foi atualizado com sucesso!")
        } else {
            console.log("O jogo não foi encontrado.")
        }
    }
*/
    atualizar(nome: string, novoPreco: number, jogo: Jogo): void {
        let buscarJogo = this.buscarNoArray(nome);
        if (buscarJogo != null) {
            jogo.preco = novoPreco;
        }
    }

    gerarNumero(): number {
        return ++this.numero;
    }

    deletar(nome: string): void {
        const index = this.listarJogos.findIndex(jogo => jogo.nome === nome);
        if (index !== -1) {
            this.listarJogos.splice(index, 1);
            console.log(`Jogo "${nome}" deletado com sucesso!`);
        } else {
            console.log(`Jogo "${nome}" não encontrado.`);
        }
    }

    public buscarNoArray(nome: string): Jogo | null {
        for (let jogo of this.listarJogos) {
            if (jogo.nome === nome) 
            return jogo;
        }
        return null;
    }
}