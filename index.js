class Heroi {

    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    ataque() {

        let tipoAtaque = "";

        if (this.tipo === 'Mago') {
            tipoAtaque = 'magia';

        } else if (this.tipo === 'Guerreiro') {
            tipoAtaque = 'espada';

        } else if (this.tipo === 'Monge') {
            tipoAtaque = 'artes marciais';

        } else if (this.tipo === 'Ninja') {
            tipoAtaque = 'shuriken';
        }

        console.log(`O ${this.tipo} atacou usando ${tipoAtaque}`);
    }
}

const heroi1 = new Heroi('Gandalf', 2019, 'Mago');
const heroi2 = new Heroi('Aragorn', 87, 'Guerreiro');
const heroi3 = new Heroi('Bruce Lee', 32, 'Monge');
const heroi4 = new Heroi('Naruto', 17, 'Ninja');

heroi1.ataque();
heroi2.ataque();
heroi3.ataque();
heroi4.ataque();