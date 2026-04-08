abstract class Jugador {
    public nickname: string;
    private vida: number = 100;

    constructor(nickname: string) {
        this.nickname = nickname;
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
        let vidaActual = this.recoverVida();
        vidaActual = vidaActual - (vidaActual * 0.30);
        this.addVida(vidaActual);
        console.log(this.nickname + " después de la aventura tiene " + vidaActual + "% de vida");
    }

    acuatico(): void {
        let vidaActual = this.recoverVida();
        vidaActual = vidaActual - (vidaActual * 0.50);
        vidaActual = vidaActual + (vidaActual * 0.10);
        this.addVida(vidaActual);
        console.log(this.nickname + " después de el acuatico tiene " + vidaActual + "% de vida");
    }

    endgame(): void {
        let vidaActual = this.recoverVida();
        vidaActual = vidaActual - (vidaActual * 0.50);
        this.addVida(vidaActual);
        console.log(this.nickname + " después de el endgame tiene " + vidaActual + "% de vida");
    }
}

let jugador1 = new Mundo1("Ship captain");

jugador1.aventura();
jugador1.acuatico();
jugador1.endgame();