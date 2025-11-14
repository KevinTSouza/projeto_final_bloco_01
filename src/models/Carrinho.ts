import { Jogo } from "./Jogo";

export class Carrinho {

    private _itens: Jogo[] = [];

    adicionarItem(jogo: Jogo): void {
        this._itens.push(jogo);
        console.log(`O jogo "${jogo.getNome()}" foi adicionado ao carrinho.`);
    }

    removerItem(nome: string): void {
        const index = this._itens.findIndex(jogo => jogo.getNome() === nome);
        if (index !== -1) {
            this._itens.splice(index, 1);
            console.log(`O jogo "${nome}" foi removido do carrinho.`);
        } else {
            console.log(`O jogo "${nome}" não foi encontrado no carrinho.`);
        }
    }

    listarItens(): void {
        if (this._itens.length === 0) {
            console.log("O carrinho está vazio.");
            return;
        }
        console.log("Itens no carrinho:");
        this._itens.forEach(jogo => {
            console.log(`- ${jogo.getNome()} - R$${jogo.getPreco().toFixed(2)}`);
        });
    }

    calcularTotal(): number {
        return this._itens.reduce((total, jogo) => total + jogo.getPreco(), 0);
    }

    finalizarCompra(): void {
        const total = this.calcularTotal();
        console.log(`Compra finalizada. Total a pagar: R$${total.toFixed(2)}`);
        this._itens = [];
    }
}