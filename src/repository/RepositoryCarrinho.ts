import { Jogo } from "../models/Jogo";

export interface RepositoryCarrinho {
    adicionarItem(jogo: Jogo): void;
    removerItem(nome: string): void;
    listarItens(): void;
    calcularTotal(): number;
    finalizarCompra(): void;
}