export abstract class Jogo {

    private _nome: string;
    private _preco: number;
    private _plataforma: number;
    private _genero: string;


    constructor(nome: string, preco: number, plataforma: number, genero: string) {
        this._nome = nome;
        this._preco = preco;
        this._plataforma = plataforma;
        this._genero = genero;
    }

    public get nome(): string {
        return this._nome;
    }

    public get preco(): number {
        return this._preco;
    }

    public get plataforma(): number {
        return this._plataforma;
    }

    public get genero(): string {
        return this._genero;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public set plataforma(plataforma: number) {
        this._plataforma = plataforma;
    }

    public set genero(genero: string) {
        this._genero = genero;
    }

    public exibirDetalhes(): void {
        let plataforma: string;
        switch (this._plataforma) {
            case 1:
                plataforma = "PC";
                break;
            case 2:
                plataforma = "Console";
                break;
            default:
                plataforma = "Desconhecida";
        }

        console.log("====================================");
        console.log("Detalhes do Jogo:");
        console.log("====================================");
        console.log(`Nome: ${this._nome}`);
        console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
        console.log(`Plataforma: ${this._plataforma}`);
        console.log(`Gênero: ${this._genero}`);
    }
}

