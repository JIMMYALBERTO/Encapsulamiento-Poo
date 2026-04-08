abstract class Jugador {
    public nickname: string;
    private vida: number = 100;

    constructor(nickname: string) {
        this.nickname = nickname;
        console.log("Jugador creado con exito:", this.nickname);
        console.log("Su Vida inicial:", this.vida + "%");
    }

    protected recoverVida(): number {
        return this.vida;
    }

    protected addVida(nuevaVida: number): void {
        this.vida = nuevaVida;
    }
}

class Mundo1 extends Jugador {

    aventura(): void {
        let vida = this.recoverVida();
        vida = vida - (vida * 0.30);
        this.addVida(vida);

        console.log(" Aventura ");
        console.log(this.nickname + " Ya perdió 30% de su vida.");
        console.log("Su Vida restante:", this.recoverVida() + "%");
    }

    acuatico(): void {
        let vida = this.recoverVida();
        vida = vida - (vida * 0.50);
        vida = vida + (vida * 0.10);
        this.addVida(vida);

        console.log(" Acuático ");
        console.log(this.nickname + " Ya perdió 50% de vida, pero recuperó 10% de vida.");
        console.log("Su Vida restante:", this.recoverVida() + "%");
    }

    endgame(): void {
        let vida = this.recoverVida();
        vida = vida - (vida * 0.50);
        this.addVida(vida);

        console.log(" Endgame ");
        console.log(this.nickname + " Ya perdió 50% de vida.");
        console.log("Su Vida restante:", this.recoverVida() + "%");
    }
}

let jugador = new Mundo1("boatgame");

jugador.aventura();
jugador.acuatico();
jugador.endgame();