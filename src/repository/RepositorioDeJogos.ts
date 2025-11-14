import { Jogo } from "../models/Jogo";
import { Carrinho } from "../models/Carrinho";

export interface RepositorioDeJogos {
    cadastrarJogo(jogo: Jogo): void;
    listarJogos(): void;
    buscarJogo(nome: string): void;
    editar(nome: string, jogoAtualizado: Jogo): void;
    deletar(nome: string): void;

    adicionarAoCarrinho(jogo: Jogo): void;
    removerDoCarrinho(nome: string): void;
    listarItensDoCarrinho(): void;
    calcularTotalDoCarrinho(): number;
    finalizarCompraDoCarrinho(): void;
}