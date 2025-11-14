import { Jogo } from "./Jogo";

export class JogoPC extends Jogo {

    private _requisitosMinimos: string;
    private _requisitosRecomendados: string;
    constructor(nome: string, preco: number, plataforma: number, genero: string, requisitosMinimos: string, requisitosRecomendados: string) {
        super(nome, preco, plataforma, genero);
        this._requisitosMinimos = requisitosMinimos;
        this._requisitosRecomendados = requisitosRecomendados;
    }

    public get RequisitosMinimos(): string {
        return this._requisitosMinimos;
    }

    public get RequisitosRecomendados(): string {
        return this._requisitosRecomendados;
    }

    public set RequisitosMinimos(requisitosMinimos: string) {
        this._requisitosMinimos = requisitosMinimos;
    }

    public set RequisitosRecomendados(requisitosRecomendados: string) {
        this._requisitosRecomendados = requisitosRecomendados;
    }

    public exibirDetalhes(): void {
        super.exibirDetalhes();
        console.log("Requisitos Minimos: " + this._requisitosMinimos);
        console.log("Requisitos Recomendados: " + this._requisitosRecomendados);
        console.log("====================================");
    }
}