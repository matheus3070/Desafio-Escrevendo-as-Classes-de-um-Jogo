class heroi{
    constructor(nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar(){
        if (this.tipo == "mago"){
            console.log(`O ${this.tipo} atacou usando magia`);
        } else if (this.tipo == "guerreiro"){
            console.log(`O ${this.tipo} atacou usando espada`);
        } else if (this.tipo == "monge"){
            console.log(`O ${this.tipo} atacou usando artes marciais`);
        } else if (this.tipo == "ninja"){
            console.log(`O ${this.tipo} atacou usando shuriken`);
        }
    }
};


// criei vários objetos, testei todos ao mesmo tempo e funcionou normalmente
let heroi1 = new heroi("matheus", 23, "mago");
let heroi2 = new heroi("eduardo", 24, "guerreiro");
let heroi3 = new heroi("matheus correia", 23, "monge");
let heroi4 = new heroi("dhiogo", 23, "ninja");

// mas aqui, limitei os testes apenas para uma saída, já que é só mudar o nome do objeto para dar a saida necessaria
console.log(heroi1);
heroi1.atacar();