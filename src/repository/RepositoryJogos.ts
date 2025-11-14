import { Jogo } from "../models/Jogo";

export interface RepositoryJogos {
    cadastrarJogo(jogo: Jogo): void;
    listarTodos(): void;
    buscarJogo(nome: string): void;
    atualizar(jogo: Jogo): void;
    deletar(nome: string): void;
}