import { Jogo } from "../models/Jogo";
import { RepositoryCarrinho } from "../repository/RepositoryCarrinho";


export class CarrinhoController implements RepositoryCarrinho {

    private listarItensCarrinho: Array<Jogo> = new Array<Jogo>();

    adicionarItem(jogo: Jogo): void {
        this.listarItensCarrinho.push(jogo);
        console.log(`O jogo "${jogo.nome}" foi adicionado ao carrinho.`);
    }

    removerItem(nome: string): void {
        const index = this.listarItensCarrinho.findIndex(jogo => jogo.nome === nome);
        if (index !== -1) {
            this.listarItensCarrinho.splice(index, 1);
            console.log(`O jogo "${nome}" foi removido do carrinho.`);
        } else {
            console.log(`O jogo "${nome}" não foi encontrado no carrinho.`);
        }
    }

    listarItens(): void {
        if (this.listarItensCarrinho.length === 0) {
            console.log("O carrinho está vazio.");
            return;
        }
        console.log("Itens no carrinho:");
        this.listarItensCarrinho.forEach(jogo => {
            console.log(`- ${jogo.nome} - R$${jogo.preco.toFixed(2)}`);
        });
    }

    calcularTotal(): number {
        return this.listarItensCarrinho.reduce((total, jogo) => total + jogo.preco, 0);
    }

    finalizarCompra(): void {
        const total = this.calcularTotal();
        console.log(`Compra finalizada. Total a pagar: R$${total.toFixed(2)}`);
        this.listarItensCarrinho = [];
    }

    public buscarNoCarrinho(nome: string): Jogo | null {
        for (let jogo of this.listarItensCarrinho) {
            if (jogo.nome === nome) {
                return jogo;
            }
        }
        return null;
    }
}