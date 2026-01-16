# Guia de Estudo: TypeScript

Este guia é uma introdução completa ao TypeScript, abordando desde o setup inicial até conceitos avançados. TypeScript é um superconjunto do JavaScript que adiciona tipagem estática opcional, tornando o desenvolvimento mais seguro e o código mais fácil de entender e manter.

## Índice

- [O Que É TypeScript?](#o-que-é-typescript)
- [Setup e Compilação](#setup-e-compilação)
- [Tipos Básicos](#tipos-básicos)
- [Tipos Avançados](#tipos-avançados)
- [Classes e Interfaces](#classes-e-interfaces)
- [Generics](#generics)
- [Conclusão](#conclusão)

## O Que É TypeScript?

TypeScript é uma linguagem de programação desenvolvida pela Microsoft que adiciona tipagem estática e outros recursos ao JavaScript. Ele ajuda a detectar erros em tempo de desenvolvimento, melhorar a documentação do código e facilita a manutenção.

### Vantagens

- **Detecção de Erros Precoce**: Encontra erros antes mesmo de executar o código.
- **Refatoração Segura**: Ferramentas de refatoração mais poderosas, devido à tipagem explícita.
- **Documentação Implícita**: Os tipos agem como documentação sobre o que o código espera e retorna.

## Setup e Compilação

Para começar com TypeScript, você precisa instalar o compilador TypeScript (`tsc`).

### Instalação

```bash
npm install -g typescript
```

# Configurações importantes: `tsconfig.json`

`tsconfig.json` nele tem as dependencias do projeto e você pode altera-las para ele ficar visivel tem que digitar `tsc --init`no terminal, esse comando cria o arquivo `tsconfig.json` e um arquivo `readme.md`, alguns comentarios devem ser alterados de acordo com o projeto, mas alguns básicos:

- `"rootDir": "src",` ele espeficida a origem dos arquivos.ts, onde eles estao, no nosso caso o diretorio src;
- `"outDir": "dist",` ela especifica a saida depois da compilação, destino do arquivo compilado, no nosso caso o diretorio dist fica os arquivos.js;
- `"target": "es2016",` após a compilação ele converte para essa versao de javascript, podemos mudar caso queiramos dependendo do projeto;
- `tsmap` ele permite ver os arquivos.ts no console caso queira debugar;
- `"removeComments": true,` ele exclui os comentarios do arquivo compilado, que no caso é o arquivo.js;
- `"noEmitOnError": true,` quando temos um erro no arquivo.ts ele vai compilar mesmo assim e nao vai enviar o erro para o arquivo.js;
- `"noImplicitAny": true,`  Habilita o relatório de erros para expressões e declarações com um tipo 'any(qualquer)' implícito, mas se voce habilitar o `"strict":true,` ele habilita `"noImplicitAny"` e outras propriedades do arquivo `tsconfig.json`
   - "noImplicitAny": true, 
   - "strictNullChecks": true,                          
   - "strictFunctionTypes": true, 
   - "strictBindCallApply": true,
   - "strictPropertyInitialization": true,
   - "noImplicitThis": true, 
   - "useUnknownInCatchVariables": true,
   - "alwaysStrict": true,
- `"noUnusedLocals": true,` ela avisa que tem uma variavel criada que nunca foi usada, isso é bom para poupar linhas de código
- `"noUnusedParameters": true,` ela avisa quando uma função tem parametros que não foram utilizados
- `"noImplicitReturns": true,` Habilite o relatório de erros para caminhos de código que não retornam explicitamente em uma função

como essa alterações nao necessitamos compilar desse jeito (tsc index.ts) basta colocar tsc, pois ele roda o compiler para todos os arquivos.

## Configurando [Watch Mode]
Ele permite uma compilação mais rapida para isso modificamos o arquivo `tsconfig.json`, como ja foi feita anteriormente, basta digitar `tsc --watch` ou `tsc -w`, é como uma compilação automática, ele fica espando uma mudança no arquivo, quando mudarmos algo no projeto ele compila, ele se aplica para todos os arquivos do nosso projeto. O termianl fica travado dai é só digitar `crtl + c`

# Include e exclude
Podemos dizer qual arquivo queremos compilar, se tivermos mais de um arquivo podemos dizer qual compilar, ex: arquivo_1.ts, arquivo_2.ts,arquivo_3.ts, posso escolher compilar o 1 e o 2 usando o `include e exclude`
para isso vamos no arquivo `tsconfig.json` e no final antes da ultima chave colocamos uma virgula e escolhemos a operação `include` ou `exclude` ele criara uma lista[] e dentro temos que colocar o caminho do arquivo que deseja fazer a operação, a imagem ilustra a operação:<br><br>
![ts](./assets/1.png)<br><br>
Podemos fazer mais operações dessas:<br><br>
![ts](./assets/2.png)


# Tipos Básicos 
```tsx
//modo de declaração
let idade: number = 25;
let nome: string = 'João';
let isEstudante: boolean = true;
let valorNulo: null = null;
let indefinido: undefined = undefined;
let qualquerCoisa: any = 'Pode ser qualquer tipo';

console.log(typeof idade);//mostra o tipo da variavel
```

# Any
```tsx
//variaveis do tipo any é quando nao deixamos explicito o tipo dela

let value;
value = 40;
value = "texto"

// o correto é explicitar o tipo
let value:number;
value = 40;
value = "texto"//aqui acusaria um erro
```

# Arrays
```tsx
let vetor: number[] = [10,20,30];
let vetor = [10,20,'a'];
//caso nao tivesse a especificação haveria um aviso do proprio typescript de que ele é composto de number/string no contexto de que devemos passar um vetor de inteiros para uma funcao, isso acarretaria em um erro, caso fosse necessario passar um vetor misto com valores fixos, poderiamo substituir por uma tupla
let array: string[] = ["wuesley","nogueira",'paz'];
```

# Tuplas
```tsx
let item:[string,number,boolean] = ['appele', 3, true];
//nao podemos inverter a ordem e nem adicionar mais elementos, pois nao foi especificado. Esse tipo de variavel tem metodos prontos para uso, basta colocar o . após o nome, ex:
const index = item.findIndex(item => item === "apple");
// findIndex percorre o array e aplica a função de callback em cada elemento.
// A função de callback verifica se o elemento é "apple".
// Quando a condição for verdadeira, findIndex retorna o índice do primeiro elemento que satisfaça a condição.
```

# Enum
```tsx
//enum ele cria basicamente um array baseado em nomes de objetos ele transfere o nome para um indice
enum Direction{
    up,
    down,
    left,
    rigth,
}

function getDirectionMessage(direction:Direction): string{
    switch (direction) {
        case Direction.up:
            return "movendo para cima";
            break;
        case Direction.down:
            return "movendo para baixo";
        case Direction.left:
            return "movendo para esquerda";
        case Direction.rigth:
            return "movendo para direita";
        default:
            return "ficou parado";
    }
}

console.log (getDirectionMessage(Direction.up))
console.log (getDirectionMessage(Direction.left))
console.log (getDirectionMessage(Direction.left))

// ele é bom para quando voce precisa associar dois itens 
enum role { admin = 1, read = 2, backup = 3}

const user ={
    firstname: 'wuesley',
    age: 31,
    role: 3
}
```

# Funções
```tsx
// se nao definir o tipo dos parametros o retorno tambem nao estara definido
function nome_da_funcao(variavel: string){
  return `ola, ${variavel}`;
}

console.log(nome_da_funcao("wues"));
// para garantir que o retorno seja do mesmo tipo, basta especificar o tipo apos a driação da função
function nome_da_funcao(variavel: string):string{
  return `ola, ${variavel}`;
}
console.log(nome_da_funcao("wues"));

// função sem retorno (retornar um void)
function result(price:number){
    console.log("hello");
}
```

# Objetos
```tsx
// declaração de objetos
let usuario: {name: string; idade: number} = {
    name: "wues",
    idade: 31,
};

// Melhor adicionar uma tipagem explícita para user
const user: {firstname: string; idade: number} = {
    firstname: 'wuesley',
    idade: 31
}

// Corrigir a tipagem do user2 para refletir as propriedades específicas
const user2: {firstname2: string; idade2: number} = {
    firstname2: 'wuesley',
    idade2: 31
}

user.firstname = 'teste';
user2.firstname2 = 'nogueira';
usuario.idade = 90;
```

# Unknown
```tsx
// é usado para garantir que uma variavel é de determinado tipo
// ele é ideal para quando nao sabemos o tipo de input, dai fazer a verificação e associar o conteudo do input a uma variavel
let itemInput: unknown;
let itemName: string; 

itemInput = 10;
itemInput = 'apple';

//itemName TEM que ser uma string, mas foi passado como unknown, entao unknown tem que fazer uma verificação para ver se é string
//se chegar uma string ele armazena na variavel itemName, pois ela só aceita string
if (itemInput === 'string') {
    itemName = itemInput
}
```

# Never
```tsx
// nunca retorna um valor para o console ele deve ser utilizado para quando voce quiser gerar um erro propositalmente
function generateError(message:string, code:number): never{
    throw{message:message, errorCode:code}
}

console.log(generateError('the application crashed', 500));
```

# Alias
```tsx
// alias é como um apelido, pseudonimo, é como o typedef do c
// encapsulamos as propriedades de usuario e podemos usar em outras coisas
type Users ={
    firstname: string,
    idade: number
}

const user: Users ={
    firstname: 'wuesley',
    idade: 31
}
```

# Union type
```tsx
// permite que uma variavel armazene dois tipos
function userInput(input1:number | string, input2:number | string){
    let result
    if (typeof input1 === 'number' && typeof input2 === 'number') {
        result = input1 + input2
    } else {
        result = input1.toString() + input2.toString()
    }
    return result
}

const combinePrices = userInput(10,20)
console.log(combinePrices)

const combineName = userInput('Apple','Avocado')
console.log(combineName)
```

# Literal type
```tsx
// voce associa um valor especifico a uma variavel e se houver alteração desse valor dará erro! funciona para numeros e strings
let productPrice: 10 | 20 | 30
productPrice = 20

let productSize: 'S' | 'M' | 'L'
productSize = 'S' 
```

# Intersection
```tsx
// intersecao é a forma que temos de combinar dois objetos ou duas alias
//alias 1
type User ={
    firstName: string
    age: number
}
//alias 2
type Job ={
    id:number
    role:string
}

//queremos criar um objeto e usar as propriedades das duas, mas elas estao separadas em duas alias, para isso usamos intersection
type employee = User & Job

//agora conseguimos armazenar informações dos alias
const e1:employee = {
    firstName: 'wues',
    age:31,
    id:221,
    role: 'Admin'
}
```

# Classes e interfaces 
```tsx
//definindo a classe
class Users{

    //atributos
    name: string
    private balance: number //agora nao pode ser acessado de fora da classe

    //construtor
    constructor(n:string,b:number){
        this.name = n
        this.balance = b
    }
    //metodos
    addMoney(amount:number){
        this.balance += amount
    }
}

//instanceando um objeto
const user1 = new Users('wues',3000000)
const user2 = new Users('wuesley',3000000)

//utilizando o metodo
user2.addMoney(20)

console.log(user1)
console.log(user2)
```
# Interfaces

Em TypeScript, uma interface é uma maneira de definir a forma que um objeto ou uma classe deve ter. Interfaces são usadas para especificar contratos que uma classe ou objeto deve seguir. Elas permitem declarar a estrutura (como propriedades e métodos) que uma entidade deve possuir, sem se preocupar com sua implementação.

Características principais de interfaces em TypeScript:
Contratos de estrutura: Interfaces definem a forma que os objetos ou classes devem seguir. Isso é útil para garantir que diferentes partes do seu código sigam um padrão.
Classes e Objetos: Tanto classes quanto objetos podem implementar interfaces.
Optional Properties: Propriedades dentro de uma interface podem ser opcionais.
Readonly Properties: Propriedades que não podem ser modificadas após a criação.

```tsx
interface Animal {
  name: string;
  age: number;
  speak(): void;
}

class Dog implements Animal {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(this.name + " says Woof!");
  }
}

const myDog = new Dog("Buddy", 3);
myDog.speak();  // Saída: Buddy says Woof! 
```
# ReadOnly
permite que um atributo possa ser `acessado`, mas `NÃO ALTERADO`

```tsx
//definindo a classe
class Users{

    //atributos
    name: string
    readonly balance: number //agora nao pode ser acessado de fora da classe

    //construtor
    constructor(n:string,b:number){
        this.name = n
        this.balance = b
    }
    //metodos
    addMoney(amount:number){
        this.balance += amount
    }
}

//instanceando um objeto
const user1 = new Users('wues',3000000)
const user2 = new Users('wuesley',3000000)

//utilizando o metodo
user2.addMoney(20)

//acessando o atributo
user1.balance = 5 //nao conseguimos mudar 
user1.balance     //so acessa-la

console.log(user1)
console.log(user2)
```
# Modo enxuto de criar classes/construtor
Antes faziamos assim:
```tsx
class movies {
    readonly id:number
    public name: string

    constructor(id: number, name: string) {
        this.id = id
        this.name = name
    }
}
```
Agora podemos criar os atributos e inicializar dentro do construtor
```tsx
class movies {
    constructor(public readonly id:number, public name: string, private _price:number) {
        
    }
}
```
# Index signatures
É quando queremos criar uma classe e os atributos dela não são fixos, queremos criar os atributos quando criamos o objeto.

```tsx
//criamos a classe
class Hotelrooms {
    [roonNumber:string]: string//é como alocar memoria para armazenar os atributos
}

//instanciei um objeto
let room = new Hotelrooms()

// estamos armaenando os atributos dentro da classe
room.A201 = 'wuesley'
room.A202 = 'wues'
```

# Herança
```tsx

// classe pessoa
class Person {
    constructor(public firstname:string, public lastname:string, public age:number) {
        
    }
    greet(){
        console.log('hi')
    }
}

// clientes do banco
class Clients extends Person{
    balance(){
        console.log('your balance is $250')
    }
}
// podemos acessar atributos e metodos de ambas as classes
let cliente1 = new Clients('wues','paz',31)
cliente1.balance
cliente1.age
cliente1.firstname
```
# Overriding
É quando queremos sobrescrever um método da classe pai e na classe filho
```tsx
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
```