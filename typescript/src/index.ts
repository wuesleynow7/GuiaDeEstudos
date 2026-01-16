// classe pessoa
class Person {
    constructor(public firstname:string, public lastname:string, public age:number) {
        
    }
    get greet(){
        
        return this.firstname + ' ' + this.lastname
    }
}

// clientes do banco @overriding o metodo da classe Person
class Clients extends Person{
    override get greet(){
       //não precisamos fazer assim 
        return 'dear' + this.firstname + ' ' + this.lastname
    }
}
//funcionario do banco @overriding o metodo da classe Person
class Staff extends Person{
    override  get greet(){
        //podemos fazer assim para melhor entendimento
        return 'hi' + super.greet
    }
}

// podemos acessar atributos e metodos de ambas as classes
let cliente1 = new Clients('wues','paz',31)
let staff1 = new Staff('wues','paz',31)

console.log(cliente1.greet)
console.log(staff1.greet)
