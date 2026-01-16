# Guia de Estudo: Javascript

Este guia é uma introdução completa ao JavaScript, abordando desde o setup inicial até conceitos avançados. 

## Índice

### 1. [Javascript Básico](#javascript-básico)

   - [O Que É JavaScript e que problemas ele resolve?](#o-que-é-javascript-e-que-problemas-ele-resolve)
   - [Declarações de variaveis](#declarações-de-variaveis)
   - [Diferenças entre var, let e const](#tipos-básicos)
   - [Tipos de dados](#tipos-de-dados)
   - [Comentários](#comentários)
   - [Operadores](#operadores)
   - [If/else](#ifelse)
   - [Switch](#switch)
   - [Loops](#loops)
     - [`for`](#for)
     - [`while`](#while)
     - [`do while`](#dowhile)
     - [`for/In`](#forin)
     - [`for/Of`](#forof)
     - [`forEach`](#foreach)
   - [Funções](#funções)
     - [Funções Nomeadas](#funções-nomeadas)
     - [Funções Anônimas](#funções-anônimas)
     - [Arrow Functions](#arrow-functions)
     - [Parâmetros e Retorno](#parâmetros-e-retorno)
   - [Arrays](#arrays)
      - [Métodos de Arrays](#métodos-de-arrays)
      - [Map, Filter e Reduce](#map-filter-e-reduce)
   - [Objetos](#objetos)
     - [Criando Objetos](#criando-objetos)
     - [Manipulando Propriedades](#manipulando-propriedades)

---
### 2. [JavaScript Intermediário](#javascript-intermediário)
   - [Manipulação do DOM](#manipulação-do-dom)
     - [Selecionando Elementos](#selecionando-elementos)
     - [Modificando Elementos](#modificando-elementos)
     - [Eventos e Listeners](#eventos-e-listeners)
   - [Temporizadores (`setTimeout` e `setInterval`)](#temporizadores)
   - [Web Storage (`localStorage` e `sessionStorage`)](#web-storage)
   - [Manipulação de Strings](#manipulação-de-strings)
   - [Spread e Rest Operators](#spread-e-rest-operators)
   - [Destructuring Assignment](#destructuring-assignment)
   - [Módulos (`import` e `export`)](#módulos)
   - [Callback Functions](#callback-functions)
   - [Promises e Async/Await](#promises-e-asyncawait)
   - [JSON e Fetch API](#json-e-fetch-api)

---

### 3. [JavaScript Avançado](#javascript-avançado)
   - [Programação Orientada a Objetos](#programação-orientada-a-objetos)
     - [Classes e Métodos](#classes-e-métodos)
     - [Herança e Polimorfismo](#herança-e-polimorfismo)
     - [Encapsulamento](#encapsulamento)
   - [Design Patterns](#design-patterns)
   - [Manipulação de Erros (Try/Catch)](#manipulação-de-erros)
   - [Expressões Regulares (RegExp)](#expressões-regulares)
   - [JavaScript Assíncrono](#javascript-assíncrono)
   - [WebSockets](#websockets)
   - [Service Workers e PWA](#service-workers-e-pwa)
   - [Teste de Código (Jest, Mocha, Chai)](#teste-de-código)
   - [Performance e Otimização](#performance-e-otimização)
   - [JavaScript no Back-End (Node.js)](#javascript-no-back-end-nodejs)

---

### 4. [JavaScript Diversos](#javascript-diversos)
   - [Comandos de Entrada e Saída (`prompt`, `alert`, `console.log`)](#comandos-de-entrada-e-saída)
   - [Refresh e Redirect](#refresh-e-redirect)
   - [Modificando HTML com JavaScript](#modificando-html)
   - [Trabalhando com Datas (`Date`)](#trabalhando-com-datas)
   - [Debounce e Throttle](#debounce-e-throttle)
   - [Event Loop e Call Stack](#event-loop-e-call-stack)
   - [WebAssembly (WASM)](#webassembly-wasm)
   - [JavaScript em Projetos Reais](#javascript-em-projetos-reais)

---


<br><br><br><br>

# Javascript Básico
## O Que É JavaScript e que problemas ele resolve?

**JavaScript** é uma linguagem de programação de alto nível, interpretada e amplamente utilizada para desenvolver páginas da web interativas. Ela é uma das tecnologias fundamentais da web, junto com HTML (para estrutura) e CSS (para estilização). JavaScript permite adicionar dinamismo e interatividade aos sites, tornando-os mais envolventes e funcionais.

---

### **Problemas que o JavaScript resolve**
1. **Interatividade em páginas web:**
   - Torna possível criar elementos interativos, como sliders de imagens, menus suspensos, animações e notificações.
   - Exemplos:
     - Atualizar um campo de busca enquanto o usuário digita (pesquisa em tempo real).
     - Mostrar ou ocultar seções de um site sem recarregar a página.

2. **Manipulação de DOM:**
   - DOM (Document Object Model) é a estrutura de uma página web. JavaScript pode acessar e modificar essa estrutura, permitindo:
     - Adicionar ou remover elementos HTML.
     - Alterar estilos dinamicamente.
     - Responder a eventos, como cliques de botão ou mudanças em um formulário.

3. **Comunicação com servidores (AJAX):**
   - Permite enviar e receber dados de servidores sem recarregar a página inteira.
   - Isso é amplamente usado para criar aplicações web modernas, como chats em tempo real ou preenchimento automático de formulários.

4. **Validação de formulários:**
   - Verifica os dados inseridos pelos usuários antes de enviá-los para o servidor.
   - Exemplo: Confirmar que um campo de e-mail tem um formato válido.

5. **Desenvolvimento de aplicações completas (Full-Stack):**
   - Com o advento de **Node.js**, JavaScript também pode ser usado no back-end para criar servidores e APIs, tornando-se uma linguagem poderosa para desenvolvimento de ponta a ponta.

6. **Criação de jogos e animações:**
   - Por meio de bibliotecas como **Canvas API** e **WebGL**, permite criar gráficos e animações para jogos e aplicações.

7. **Integração com dispositivos:**
   - Usado para acessar APIs modernas de dispositivos, como GPS, câmeras e microfones, por meio de APIs de navegador.

8. **Desenvolvimento de aplicativos móveis e desktop:**
   - Ferramentas como **React Native** e **Electron** permitem criar aplicativos móveis e desktop com JavaScript.

---

### **Por que JavaScript é tão importante?**
- **Universalidade:** Funciona em praticamente todos os navegadores e dispositivos.
- **Comunidade e suporte:** Possui uma vasta comunidade e inúmeras bibliotecas/frameworks (como React, Angular, Vue.js) que aceleram o desenvolvimento.
- **Flexibilidade:** Pode ser usado tanto no front-end quanto no back-end, além de suportar programação assíncrona para tarefas complexas.

Com JavaScript, desenvolvedores conseguem criar desde páginas simples e dinâmicas até aplicações web completas, jogos e sistemas robustos. Ele é essencial para proporcionar uma experiência de usuário rica e interativa.



# Declarações de variaveis

```js
//A var deve ser usada somente em código escrito para navegadores mais antigos
var x = 5;
let x = 5;
const x = 5; //não pode ser alterado

const price1 = 5;
const price2 = 6;
let total = price1 + price2; // O valor total pode ser alterado.
```

## Declarações de variaveis
Variáveis ​​são contêineres para armazenar dados
Variáveis ​​JavaScript podem ser declaradas de 4 maneiras:

* `Automaticamente`
* Usando `var`
* Usando `let`
* Usando `const`

Exemplo:
- `Automaticamente`
```js
x = 5;
y = 6;
z = x + y;
nome = "wues";
```

- `var`
```js
var carName;
var x = 5;
var y = 6;
var z = x + y;
//var deve ser usada somente em código escrito para navegadores mais antigos.

var carName; // nao tem valor, ou seja undefined 
carName = "Volvo"; // agora tem valor ou pode-se declarar tudo junto
var carName = "Volvo";

//declarando multiplas variaveis 
var person = "John Doe", carName = "Volvo", price = 200;

//declarando multiplas variaveis
var person = "John Doe",
carName = "Volvo",
price = 200;
```

- `let`
```js
let x = 5;
let y = 6;
let z = x + y; 

let carName; // nao tem valor, ou seja undefined 
carName = "Volvo"; // agora tem valor ou pode-se declarar tudo junto
let carName = "Volvo";

//declarando multiplas variaveis 
let person = "John Doe", carName = "Volvo", price = 200;

//declarando multiplas variaveis
let person = "John Doe",
carName = "Volvo",
price = 200;
```

- `const`
```js
const x = 5;
const y = 6;
const z = x + y;
```
Somente `var` aceita redeclaração após declaração!

# Tipos de dados
Isso mesmo! JavaScript é uma linguagem de tipagem dinâmica (ou seja, não é fortemente tipada), o que significa que você não precisa declarar explicitamente o tipo de uma variável. O tipo é determinado automaticamente pelo valor atribuído.  

Aqui estão os **tipos de dados** em JavaScript:  

### **Tipos Primitivos**
São os tipos básicos e imutáveis da linguagem.  
| Tipo          | Descrição | Exemplo |
|--------------|------------|----------------|
| `string`    | Texto, delimitado por aspas simples (`'`), duplas (`"`) ou template literals (`` ` ` ``). | `"Olá, mundo!"` |
| `number`    | Números inteiros e de ponto flutuante. | `42`, `3.14` |
| `bigint`    | Números inteiros grandes (a partir do `Number.MAX_SAFE_INTEGER`). | `9007199254740991n` |
| `boolean`   | Valores lógicos `true` ou `false`. | `true`, `false` |
| `undefined` | Representa uma variável sem valor atribuído. | `let x; // undefined` |
| `null`      | Representa a ausência intencional de um valor. | `let y = null;` |
| `symbol`    | Identificador único e imutável (usado para propriedades de objetos). | `Symbol('id')` |

---

### **Tipos de Referência (Objetos)**
São tipos complexos que armazenam coleções de valores.  

| Tipo       | Descrição | Exemplo |
|------------|-----------------------------|----------------------------|
| `object`  | Estruturas de dados que armazenam pares chave-valor. | `{ nome: "João", idade: 25 }` |
| `array`   | Lista ordenada de valores. | `[1, 2, 3, 4, 5]` |
| `function` | Bloco de código reutilizável. | `function saudacao() { return "Oi!"; }` |
| `date`    | Representa uma data e hora. | `new Date()` |
| `regexp`  | Expressões regulares para manipulação de strings. | `/\d+/` |

---

JavaScript permite conversões automáticas entre tipos (coerção de tipo), o que pode levar a alguns comportamentos inesperados. Por isso, é importante ter cuidado ao trabalhar com valores de diferentes tipos. 🚀
- `numeros`
- `strings`
- `booleano`
- `objetos`
- `const`

```js
// Numeros:
let length = 16;
let weight = 7.5;

// Strings:
let color = "Yellow";
let lastName = "Johnson";

// Booleano
let x = true;
let y = false;

// Objeto:
const person = {firstName:"John", lastName:"Doe"};

// Array de objetos:
const cars = ["Saab", "Volvo", "BMW"];

// Objeto data:
const date = new Date("2022-03-25");
```
### Os tipos de JavaScript são dinâmicos
JavaScript tem tipos dinâmicos. Isso significa que a mesma variável pode ser usada para armazenar diferentes tipos de dados:

```js
let x;       // x é indefinido
x = 5;       // agora x é um Numero
x = "John";  // agora x é uma String
```
### Cadeias de caracteres JavaScript
Uma string (ou uma string de texto) é uma série de caracteres como "John Doe".

Strings são escritas com aspas. Você pode usar aspas simples ou duplas:
```js
// usando duas aspas:
let carName1 = "Volvo XC60";

// Usando aspas simples:
let carName2 = 'Volvo XC60';
```
Você pode usar aspas dentro de uma string, desde que elas não correspondam às aspas ao redor da string:

```js
// aspas simples dentro das aspas duplas:
let answer1 = "It's alright";
let answer2 = "He is called 'Johnny'";
let answer3 = 'He is called "Johnny"';
```


```js

```


# Comentários

```js
//esse é um comentario simples 

/*
esse é um comentario grande
*/
```

# operadores

```js
Operadores Aritméticos

| Operador |        Descrição           |
|----------|----------------------------|
| `+`      | Adição                     |
| `-`      | Subtração                  |
| `*`      | Multiplicação              |
| `**`     | Exponenciação (ES2016)     |
| `/`      | Divisão                    |
| `%`      | Módulo (Resto da divisão)  |
| `++`     | Incremento                 |
| `--`     | Decremento                 |


Operadores de Atribuição

| Operador | Exemplo    | Equivalente |                      Descrição                           |
|----------|------------|-------------|----------------------------------------------------------|
| `=`      | `x = y`    | `x = y`     | Atribui o valor de `y` a `x`                             |
| `+=`     | `x += y`   | `x = x + y` | Soma `y` ao valor de `x` e atribui o resultado a `x`     |
| `-=`     | `x -= y`   | `x = x - y` | Subtrai `y` do valor de `x` e atribui o resultado a `x`  |
| `*=`     | `x *= y`   | `x = x * y` | Multiplica `x` por `y` e atribui o resultado a `x`       |
| `/=`     | `x /= y`   | `x = x / y` | Divide `x` por `y` e atribui o resultado a `x`.          |
| `%=`     | `x %= y`   | `x = x % y` | Calcula o resto da divisão de `x` por `y` e atribui a `x`|
| `**=`    | `x **= y`  | `x = x ** y`| Eleva `x` à potência de `y` e atribui o resultado a `x`  |


Operadores de Comparação

| Operador |         Descrição            |       Exemplo       |                           Explicação                                |
|----------|------------------------------|---------------------|---------------------------------------------------------------------|
| `==`     | Igual a                      | `x == y`            | Verifica se `x` é igual a `y` (valor apenas)                        |
| `===`    | Igual a (valor e tipo)       | `x === y`           | Verifica se `x` é igual a `y` (valor e tipo)                        |
| `!=`     | Diferente de                 | `x != y`            | Verifica se `x` é diferente de `y` (valor apenas)                   |
| `!==`    | Diferente de (valor ou tipo) | `x !== y`           | Verifica se `x` é diferente de `y` (valor ou tipo)                  |
| `>`      | Maior que                    | `x > y`             | Verifica se `x` é maior que `y`.                                    |
| `<`      | Menor que                    | `x < y`             | Verifica se `x` é menor que `y`.                                    |
| `>=`     | Maior ou igual a             | `x >= y`            | Verifica se `x` é maior ou igual a `y`.                             |
| `<=`     | Menor ou igual a             | `x <= y`            | Verifica se `x` é menor ou igual a `y`.                             |
| `?`      | Operador ternário            | `condição ? x : y`  | Retorna `x` se a condição for verdadeira, caso contrário retorna `y`|



Operadores Lógicos

| Operador |     Descrição       |      Exemplo       |                       Explicação                                    |
|----------|---------------------|--------------------|---------------------------------------------------------------------|
| `&&`     | E lógico (AND)      | `x > 5 && y < 10`  | Retorna `true` se ambas as condições forem verdadeiras              |
| `||`     | OU lógico (OR)      | `x > 5 || y < 10`  | Retorna `true` se pelo menos uma das condições for verdadeira       |
| `!`      | NÃO lógico (NOT)    | `!(x > 5)`         | Inverte o valor lógico; retorna `false` se a condição for verdadeira|


Operadores de Tipo 

| Operador    |                    Descrição                        |         Exemplo       |                             Explicação                                 |
|-------------|-----------------------------------------------------|-----------------------|------------------------------------------------------------------------|
| `typeof`    | Retorna o tipo de uma variável                      | `typeof "Hello"`      | Retorna `"string"`; identifica o tipo de dado (string, number, etc.).  |
| `instanceof`| Retorna `true` se um objeto é de um tipo específico | `obj instanceof Array`| Retorna `true` se `obj` for uma instância de `Array`.                  |


Operadores Bitwise 

Operadores de bits trabalham com números de 32 bits. Os operandos são convertidos em números de 32 bits antes da operação e, em seguida, o resultado é convertido de volta para um número JavaScript.

| Operador | Descrição                        | Exemplo    | Representação Binária     | Resultado Binário | Decimal |
|----------|----------------------------------|------------|---------------------------|-------------------|---------|
| `&`      | AND (E)                          | `5 & 1`    | `0101 & 0001`             | `0001`            | `1`     |
| `|`      | OR (OU)                          | `5 | 1`    | `0101 | 0001`             | `0101`            | `5`     |
| `~`      | NOT (NÃO)                        | `~5`       | `~0101`                   | `1010`            | `10`    |
| `^`      | XOR (OU Exclusivo)               | `5 ^ 1`    | `0101 ^ 0001`             | `0100`            | `4`     |
| `<<`     | Deslocamento à esquerda          | `5 << 1`   | `0101 << 1`               | `1010`            | `10`    |
| `>>`     | Deslocamento à direita           | `5 >> 1`   | `0101 >> 1`               | `0010`            | `2`     |
| `>>>`    | Deslocamento à direita sem sinal | `5 >>> 1`  | `0101 >>> 1`              | `0010`            | `2`     |


```



# if/else 
Instruções condicionais são usadas para executar diferentes ações com base em diferentes condições.
Muitas vezes, quando você escreve código, você quer executar ações diferentes para decisões diferentes.

- A declaração if: 
Use a `if`para especificar um bloco de código JavaScript a ser executado se uma condição for `verdadeira.`
```js
if (condition) {
 //bloco de código a ser executado se a condição for verdadeira
}
```
- A declaração else:
Use `else` para especificar um bloco de código a ser executado se a condição for `falsa.`

```js
if (condition) {
  //bloco de código a ser executado se a condição for verdadeira
} else {
  //bloco de código a ser executado se a condição for falsa
}
```
* Exemplos:
```js
if (condição) {
 //bloco de código a ser executado se a condição for verdadeira
} else {
  //bloco de código a ser executado se a condição for falsa
}
//exemplo:
if (hour < 18) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}

//condicionais aninhadas 
if (condição 1) {
  //bloco de código a ser executado se a condição1 for verdadeira
} else if (condição 2) {
  //bloco de código a ser executado se a condição1 for falsa e a condição2 for verdadeira
} else {
  //bloco de código a ser executado se a condição1 for falsa e a condição2 for falsa
}

//exemplo:
if (time < 10) {
  greeting = "Good morning";
} else if (time < 20) {
  greeting = "Good day";
} else {
  greeting = "Good evening";
}
```

# switch

```js

```

# loops
Os loops são úteis se você quiser executar o mesmo código repetidamente, cada vez com um valor diferente. Diferentes tipos de loops
JavaScript suporta diferentes tipos de loops:

- `for`- percorre um bloco de código várias vezes
- `for/in`- percorre as propriedades de um objeto
- `for/of`- percorre os valores de um objeto iterável
- `while`- percorre um bloco de código enquanto uma condição especificada é verdadeira
- `do/while`- também percorre um bloco de código enquanto uma condição especificada é verdadeira

## for

```js
for (expressão 1; expressão 2; expressão 3) {
// executa o bloco de código

// A expressão 1 é executada (uma vez) antes da execução do bloco de código.

// A expressão 2 define a condição para execução do bloco de código.

// A expressão 3 é executada (toda vez) após o bloco de código ter sido executado.
}

// exemplo
for (let i = 0; i < 5; i++) {
  text += "The number is " + i + "<br>";
// A expressão 1 define uma variável antes do início do loop (seja i = 0).

// A expressão 2 define a condição para que o loop seja executado (i deve ser menor que 5).

// A expressão 3 aumenta um valor (i++) cada vez que o bloco de código no loop é executado.
}
```
 A expressão 1 é opcional, é possivel omiti-la quando os valores são definidos antes do inicio do loop.

```js
let i = 2;
let len = cars.length;
let text = "";
for (; i < len; i++) {
  text += cars[i] + "<br>";
}
```
Pode-se iniciar muitos valores na expressão 1 (separados por vírgula):
```js
for (i = 0, len = cars.length, text = ""; i < len; i++) {
  text += cars[i] + "<br>";
}
```
* **CUIDADO !** A expressão 2 também pode ser omitida, mas você deve fornecer um `break` dentro do loop, caso contrário, o loop cunca terminará. Isso travará seu navegador.

A expressão 3 também pode ser omitida (como quando você incrementa seus valores dentro do loop):

```js
let i = 0;
let len = cars.length;
let text = "";
for (; i < len; ) {
  text += cars[i] + "<br>";
  i++;
}
```

## while
O `while` loop percorre um bloco de código enquanto uma condição especificada for verdadeira.

```js
while (condição) {
  // bloco de código a ser executado
}

//exemplo
while (i < 10) {
  text += "The number is " + i;
  i++;
}
```

## do/while

O `do while` loop é uma variante do loop while. Este loop executará o bloco de código uma vez, antes de verificar se a condição é verdadeira, então ele repetirá o loop enquanto a condição for verdadeira.

```js
do {
  // bloco de código a ser executado
}
while (condição);

//exemplo
do {
  text += "The number is " + i;
  i++;
}
while (i < 10);
```

## for/in
A for ininstrução JavaScript percorre as propriedades de um objeto:

```js
for (key in object) {
  // code block to be executed
}

//exemplo 
const person = {fname:"John", lname:"Doe", age:25};

let text = "";
for (let x in person) {
  text += person[x];
}
```
### Exemplo Explicado:
- O loop for in itera sobre um objeto pessoa
- Cada iteração retorna uma chave (x)
- A chave é usada para acessar o valor da chave
- O valor da chave é person[x]


```js

```

```js

```

```js

```


## for/of

A `for/of` instrução JavaScript percorre os valores de um objeto iterável.

Ele permite que você faça um loop em estruturas de dados iteráveis, como matrizes, strings, mapas, listas de nós e muito mais:


```js

for (variavel de iteração) {
  // bloco de código a ser executado
}

//exemplo 
const cars = ["BMW", "Volvo", "Mini"];
let text = "";
for (let x of cars) {
  text += x;
}

// exemplo sobre string 
let language = "JavaScript";
let text = "";
for (let x of language) {
text += x;
}
```
- variável - Para cada iteração o valor da próxima propriedade é atribuído à variável. A variável pode ser declarada com const, let, ou var.
- iterável - Um objeto que possui propriedades iteráveis.
- `for/of` não é suportado no Internet Explorer.

# foreach

```js
let lista = ["Maçã", "Banana", "Uva"];
lista.forEach(fruta => console.log(fruta));
```

# funções
Uma função JavaScript é um bloco de código projetado para executar uma tarefa específica.

Uma função JavaScript é executada quando "algo" a invoca (a chama).
Uma função JavaScript é definida com a `function` palavra-chave , seguida de um nome , seguido de parênteses () .
Nomes de funções podem conter letras, dígitos, sublinhados e cifrões (mesmas regras das variáveis).

Os parênteses podem incluir nomes de parâmetros separados por vírgulas:
( parâmetro1, parâmetro2, ... )

O código a ser executado pela função é colocado entre chaves: {}

- Os parâmetros da função são listados entre parênteses () na definição da função.

- Os argumentos da função são os valores recebidos pela função quando ela é invocada.

- Dentro da função, os argumentos (os parâmetros) se comportam como variáveis ​​locais.
### Funções nomeadas

```js

function nome(parametro1, parametro2, parametro3) {
  // codego a ser executado
}
```
### Funções Anônimas

```js
let dobro = function(numero) {
    return numero * 2;
};
console.log(dobro(4));
```
### Arrow Functions

```js
let triplo = numero => numero * 3;
console.log(triplo(3));
```

### Invocação de função - O código dentro da função será executado quando "algo" invocar (chamar) a função:
- Quando um evento ocorre (quando um usuário clica em um botão)
- Quando é invocado (chamado) a partir do código JavaScript
- Automaticamente (auto invocado)
```js
//exemplo 1
function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

let value = toCelsius(77);

//exemplo 2
function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

let value = toCelsius();
```
Acessar uma função sem () retorna a função e não o resultado da função:
```js
function toCelsius(fahrenheit) {
  return (5/9) * (fahrenheit-32);
}

let value = toCelsius;
```
toCelsius refere-se ao objeto de função e toCelsius() refere-se ao resultado da função.
### Funções usadas como valores de variáveis
Funções podem ser usadas da mesma forma que você usa variáveis, em todos os tipos de fórmulas, atribuições e cálculos.

```js
let x = toCelsius(77);
let text = "The temperature is " + x + " Celsius";
let text = "The temperature is " + toCelsius(77) + " Celsius";
```

### Variaveis locais
Variáveis ​​declaradas dentro de uma função JavaScript tornam-se LOCAIS para a função.Variáveis ​​locais só podem ser acessadas de dentro da função.

```js
// o código aqui NÃO pode usar carName

function myFunction() {
  let carName = "Volvo";
    // código aqui PODE usar carName
}

// o código aqui NÃO pode usar carName
```
Como variáveis ​​locais são reconhecidas apenas dentro de suas funções, variáveis ​​com o mesmo nome podem ser usadas em funções diferentes.

Variáveis ​​locais são criadas quando uma função é iniciada e excluídas quando a função é concluída.

# Arrays

```js

```

# objetos

---
# JavaScript Intermediário

# Guia Completo de JavaScript

## Índice
2. [JavaScript Intermediário](#javascript-intermediario)
   - [Manipulação do DOM](#manipulacao-do-dom)
     - [Selecionando Elementos](#selecionando-elementos)
     - [Modificando Elementos](#modificando-elementos)
     - [Eventos e Listeners](#eventos-e-listeners)
   - [Temporizadores (`setTimeout` e `setInterval`)](#temporizadores-settimeout-e-setinterval)
   - [Web Storage (`localStorage` e `sessionStorage`)](#web-storage-localstorage-e-sessionstorage)
   - [Manipulação de Strings](#manipulacao-de-strings)
   - [Spread e Rest Operators](#spread-e-rest-operators)
   - [Destructuring Assignment](#destructuring-assignment)
   - [Módulos (`import` e `export`)](#modulos-import-e-export)
   - [Callback Functions](#callback-functions)
   - [Promises e Async/Await](#promises-e-asyncawait)
   - [JSON e Fetch API](#json-e-fetch-api)

## 2. JavaScript Intermediário

### Manipulação do DOM
#### Selecionando Elementos
```javascript
// Seleciona um elemento pelo ID
document.getElementById("meuElemento");

// Seleciona o primeiro elemento que corresponde ao seletor CSS
document.querySelector(".classe");
```

#### Modificando Elementos
```javascript
// Altera o texto de um elemento com ID "titulo"
document.getElementById("titulo").innerText = "Novo Texto";
```

#### Eventos e Listeners
```javascript
// Adiciona um evento de clique a um botão
document.getElementById("botao").addEventListener("click", () => alert("Clicou!"));
```

### Temporizadores (`setTimeout` e `setInterval`)
```javascript
// Executa um código após 2 segundos
setTimeout(() => console.log("Aparece depois de 2s"), 2000);

// Executa repetidamente a cada 1 segundo
setInterval(() => console.log("Aparece a cada 1s"), 1000);
```

### Web Storage (`localStorage` e `sessionStorage`)
```javascript
// Armazena um valor no localStorage
localStorage.setItem("nome", "João");
console.log(localStorage.getItem("nome"));

// Armazena um valor na sessão atual no sessionStorage
sessionStorage.setItem("sessao", "Ativa");
console.log(sessionStorage.getItem("sessao"));
```

### Manipulação de Strings
```javascript
let texto = "JavaScript é incrível!";

// Obtém o comprimento da string
console.log(texto.length);

// Converte a string para letras maiúsculas
console.log(texto.toUpperCase());

// Substitui uma palavra na string
console.log(texto.replace("incrível", "fantástico"));
```

### Spread e Rest Operators
```javascript
let numeros = [1, 2, 3];

// Utiliza o operador spread para expandir um array
let maisNumeros = [...numeros, 4, 5, 6];
console.log(maisNumeros);

// Usa rest operator para lidar com múltiplos argumentos
function soma(...valores) {
    return valores.reduce((acc, val) => acc + val, 0);
}
console.log(soma(1, 2, 3, 4));
```

### Destructuring Assignment
```javascript
let pessoa = { nome: "Ana", idade: 25 };

// Extrai propriedades de um objeto
let { nome, idade } = pessoa;
console.log(nome, idade);
```

### Módulos (`import` e `export`)
#### Arquivo `utils.js`
```javascript
// Exporta uma função
document.getElementById("botao").addEventListener("click", () => alert("Clicou!"));
export function saudacao(nome) {
    return `Olá, ${nome}!`;
}
```

#### Arquivo `main.js`
```javascript
// Importa a função do módulo
import { saudacao } from "./utils.js";
console.log(saudacao("Maria"));
```

### Callback Functions
```javascript
// Função que processa um dado e executa um callback
function processaDado(dado, callback) {
    console.log("Processando: " + dado);
    callback();
}
processaDado("Informação", () => console.log("Processo concluído!"));
```

### Promises e Async/Await
```javascript
// Função que retorna uma Promise que aguarda um tempo determinado
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Função assíncrona que usa await para aguardar a execução da Promise
async function executar() {
    console.log("Início");
    await esperar(2000);
    console.log("Depois de 2 segundos");
}
executar();
```

### JSON e Fetch API
```javascript
// Faz uma requisição para obter dados JSON
fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(response => response.json()) // Converte a resposta para JSON
    .then(json => console.log(json)); // Exibe o JSON no console
```




3. [JavaScript Avançado](#javascript-avancado)
   - [Programação Orientada a Objetos](#programacao-orientada-a-objetos)
     - [Classes e Objetos](#classes-e-objetos)
     - [Herança](#heranca)
     - [Encapsulamento](#encapsulamento)
   - [Prototype e Herança Prototipal](#prototype-e-heranca-prototipal)
   - [Closures](#closures)
   - [Event Loop e Assincronismo](#event-loop-e-assincronismo)
   - [WebSockets](#websockets)
   - [Service Workers](#service-workers)
   - [Workers e Threads no JavaScript](#workers-e-threads-no-javascript)
   - [Manipulação de Erros (Try/Catch)](#manipulacao-de-erros)
   - [Expressões Regulares (RegExp)](#expressoes-regulares)
   - [Teste de Código (Jest, Mocha, Chai)](#teste-de-codigo)
   - [Performance e Otimização](#performance-e-otimizacao)
   - [JavaScript no Back-End (Node.js)](#javascript-no-back-end)

## 3. JavaScript Avançado

### Programação Orientada a Objetos
#### Classes e Objetos
```javascript
// Definição de uma classe
class Pessoa {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    apresentar() {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}
let pessoa1 = new Pessoa("Carlos", 30);
console.log(pessoa1.apresentar());
```

#### Herança
```javascript
// Criando uma classe que herda de outra
class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
        super(nome, idade);
        this.curso = curso;
    }
    apresentar() {
        return `${super.apresentar()} Estou estudando ${this.curso}.`;
    }
}
let aluno1 = new Aluno("Mariana", 22, "Engenharia");
console.log(aluno1.apresentar());
```

#### Encapsulamento
```javascript
// Propriedades privadas com #
class ContaBancaria {
    #saldo;
    constructor(saldoInicial) {
        this.#saldo = saldoInicial;
    }
    depositar(valor) {
        this.#saldo += valor;
    }
    verSaldo() {
        return this.#saldo;
    }
}
let conta = new ContaBancaria(1000);
conta.depositar(500);
console.log(conta.verSaldo());
```

### Prototype e Herança Prototipal
```javascript
// Criando um protótipo
function Animal(tipo) {
    this.tipo = tipo;
}
Animal.prototype.falar = function() {
    return `O ${this.tipo} faz um som.`;
};

let cachorro = new Animal("cachorro");
console.log(cachorro.falar());
```

### Closures
```javascript
// Função que retorna outra função e mantém acesso ao escopo externo
function contador() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
let meuContador = contador();
console.log(meuContador()); // 1
console.log(meuContador()); // 2
```

### Event Loop e Assincronismo
```javascript
console.log("Início");
setTimeout(() => console.log("Timeout executado"), 0);
console.log("Fim");
// Saída: Início -> Fim -> Timeout executado
```

### WebSockets
```javascript
// Criando uma conexão WebSocket
let socket = new WebSocket("ws://echo.websocket.org");
socket.onopen = () => socket.send("Olá, servidor!");
socket.onmessage = event => console.log("Mensagem recebida: ", event.data);
```

### Service Workers
```javascript
// Registrando um Service Worker
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log("Service Worker registrado!", reg))
        .catch(err => console.log("Erro ao registrar Service Worker", err));
}
```

### Workers e Threads no JavaScript
```javascript
// Criando um Web Worker
let worker = new Worker("worker.js");
worker.postMessage("Olá, Worker!");
worker.onmessage = event => console.log("Resposta do Worker: ", event.data);
```

### Manipulação de Erros (Try/Catch)
```javascript
// Tratando erros com try/catch
try {
    let resultado = 10 / 0;
    if (!isFinite(resultado)) {
        throw new Error("Divisão por zero não permitida!");
    }
} catch (erro) {
    console.error("Erro capturado: ", erro.message);
}
```

### Expressões Regulares (RegExp)
```javascript
// Usando expressões regulares para validação
let regex = /^[a-zA-Z]+@[a-zA-Z]+\.com$/;
console.log(regex.test("email@dominio.com")); // true
console.log(regex.test("email@dominio")); // false
```

### Teste de Código (Jest, Mocha, Chai)
```javascript
// Exemplo de teste com Jest
function soma(a, b) {
    return a + b;
}
module.exports = soma;
```
```javascript
// Testando a função soma
const soma = require('./soma');
test('Soma de 2 + 3 deve ser 5', () => {
    expect(soma(2, 3)).toBe(5);
});
```

### Performance e Otimização
```javascript
// Medindo tempo de execução de código
console.time("Loop");
for (let i = 0; i < 1000000; i++) {}
console.timeEnd("Loop");
```

### JavaScript no Back-End (Node.js)
```javascript
// Criando um servidor HTTP com Node.js
const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello, Node.js!');
});
server.listen(3000, () => console.log("Servidor rodando na porta 3000"));
```






# Guia Completo de JavaScript

## Índice
4. [JavaScript Diversos](#javascript-diversos)
   - [Comandos de Entrada e Saída](#comandos-de-entrada-e-saida)
   - [Refresh e Redirect](#refresh-e-redirect)
   - [Modificando HTML com JavaScript](#modificando-html-com-javascript)
   - [Trabalhando com Datas (Date)](#trabalhando-com-datas)
   - [Debounce e Throttle](#debounce-e-throttle)
   - [Event Loop e Call Stack](#event-loop-e-call-stack)
   - [WebAssembly (WASM)](#webassembly-wasm)
   - [JavaScript em Projetos Reais](#javascript-em-projetos-reais)

## 4. JavaScript Diversos

### Comandos de Entrada e Saída
```javascript
// Exemplo de entrada com prompt e saída com alert e console.log
let nome = prompt("Qual é o seu nome?");
alert("Olá, " + nome + "!");
console.log("Nome digitado: ", nome);
```

### Refresh e Redirect
```javascript
// Recarregar a página após 5 segundos
to setTimeout(() => {
    location.reload();
}, 5000);

// Redirecionar para outra página após 3 segundos
setTimeout(() => {
    location.href = "https://www.exemplo.com";
}, 3000);
```

### Modificando HTML com JavaScript
```javascript
// Alterando o texto de um elemento
let titulo = document.getElementById("titulo");
titulo.textContent = "Novo Título!";

// Criando um novo elemento e adicionando ao body
let novoParagrafo = document.createElement("p");
novoParagrafo.textContent = "Parágrafo adicionado via JavaScript!";
document.body.appendChild(novoParagrafo);
```

### Trabalhando com Datas (Date)
```javascript
// Criando uma nova data e formatando
let dataAtual = new Date();
console.log("Data completa:", dataAtual);
console.log("Ano:", dataAtual.getFullYear());
console.log("Mês:", dataAtual.getMonth() + 1); // Janeiro é 0
console.log("Dia:", dataAtual.getDate());
```

### Debounce e Throttle
```javascript
// Debounce: Executa a função apenas após um tempo sem novas chamadas
function debounce(func, delay) {
    let timeout;
    return function (...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
    };
}

// Exemplo de uso
document.getElementById("campoBusca").addEventListener("input", debounce(() => {
    console.log("Busca realizada!");
}, 500));
```

```javascript
// Throttle: Garante que a função seja executada em intervalos fixos
function throttle(func, interval) {
    let lastTime = 0;
    return function (...args) {
        let now = Date.now();
        if (now - lastTime >= interval) {
            func(...args);
            lastTime = now;
        }
    };
}

// Exemplo de uso
window.addEventListener("scroll", throttle(() => {
    console.log("Scroll detectado!");
}, 1000));
```

### Event Loop e Call Stack
```javascript
console.log("Início");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise resolvida"));
console.log("Fim");
// Saída: Início -> Fim -> Promise resolvida -> Timeout
```

### WebAssembly (WASM)
```javascript
// Carregando um módulo WebAssembly
fetch("modulo.wasm")
    .then(response => response.arrayBuffer())
    .then(bytes => WebAssembly.instantiate(bytes))
    .then(({ instance }) => {
        console.log("Resultado da função do WASM:", instance.exports.somar(2, 3));
    });
```

### JavaScript em Projetos Reais
```javascript
// Exemplo de uma requisição AJAX simples
fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(response => response.json())
    .then(data => console.log("Tarefa: ", data.title));
```















































































# Comandos de entrada e saída

Saída JavaScript
Possibilidades de exibição do JavaScript, JavaScript pode "exibir" dados de diferentes maneiras:

```js
// Escrevendo em um elemento HTML, usando 
innerHTML 
// A innerHTML define o conteúdo HTML

// Escrevendo na saída HTML usando 
document.write();
// depois que um documento HTML é carregado excluirá todo o HTML existente, deve ser usado somente para testes 

//Escrevendo em uma caixa de alerta, usando 
window.alert();
//Você pode usar uma caixa de alerta para exibir dados

//Escrevendo no console do navegador, usando 
console.log();
//Para fins de depuração, você pode chamar o console.log()método no navegador para exibir dados.
```

# Modificadores



# Temporização

```js

```


```js

```