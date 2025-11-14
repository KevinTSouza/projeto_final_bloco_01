import { Jogo } from "./Jogo";

export class JogoConsole extends Jogo {

    private _tipoConsole: string;

    constructor(nome: string, preco: number, plataforma: number, genero: string, tipoConsole: string) {
        super(nome, preco, plataforma, genero);
        this._tipoConsole = tipoConsole;
    }

    public get TipoConsole(): string {
        return this._tipoConsole;
    }

    public set TipoConsole(tipoConsole: string) {
        this._tipoConsole = tipoConsole;
    }

    public exibirDetalhes(): void {
        super.exibirDetalhes();
        console.log("Tipo de Console: " + this._tipoConsole);
        console.log("====================================");
    }
}