import { Jogo } from "../models/Jogo";

export interface RepositoryJogos {
    cadastrarJogo(jogo: Jogo): void;
    listarTodos(): void;
    buscarJogo(nome: string): void;
    //atualizar(jogo: Jogo): void;
    atualizar(nome: string, novoPreco: number, jogo?: Jogo): void;
    deletar(nome: string): void;
}