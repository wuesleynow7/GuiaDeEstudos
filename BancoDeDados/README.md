# Guia Completo: Banco de dados

## Sumário

1. [O que é um banco de dados](#banco-de-dados)
   - [Diferenças entre SQL e NoSql](#diferenças-entre-sql-e-nosql)
   - [DBMS - Database Management System](#dbms)


2. [Comandos SQL](#sql)
   - [Informações dentro de uma tabela](#informações-dentro-de-uma-tabela)
   - [Tabelas relacionadas e Keys](#tabelas-relacionadas-e-keys)
   - [USE e SELECT](#use-e-select)
   - [ORDER BY](#order-by)
   - [WHERE](#where)
   - [Variações do WHERE](#variações-do-where)
   - [Modificando uma coluna](#modificando-uma-coluna)
   - [Adicionar uma coluna](#adicionar-uma-coluna)
   - [AS](#as)
   - [AND, OR e NOT](#and-or-e-not)
   - [IN](#in)
   - [Operador Between](#between)
   - [LIKE](#like)
   - [IS NULL](#is-null)
   - [LIMIT](#limit)
   - [REGEXP](#regexp)
   - [JOIN](#join)
   - [UNION](#union)
   - [DELETE](#delete)
   - [Funções do SQL](#funções-do-sql)
   - [HAVING](#having)
   - [DROP e REPLACE](#drop-e-replace)
   
3. [Manipulando linhas da tabela uma, ou varias linhas de uma tabela](#manipulando-linhas-da-tabela-uma-ou-varias-linhas-de-uma-tabela)
  
4. [Tabela](#tabelas)
   - [Copiando uma tabela ](#copiando-uma-tabela)
   - [Removendo uma tabela](#removendo-uma-tabela)
   - [Atualizar um registro da tabela](#atualizar-um-registro-da-tabela)
   - [Deletando um registro da tabela](#deletando-um-registro-da-tabela)
   - [Sub QUERRY](#sub-querry)
   - [Views](#views)

5. [Segurança](#segurança)
   - [Criando um usuário](#criando-um-usuário)
   - [Removendo um usuário](#removendo-um-usuário)
   - [Recuperando a senha de um ou vários usuários](#recuperando-a-senha-de-um-ou-varios-usuarios)
   - [Privilégios](#privilégios)
   - [Removendo privilégios](#removendo-privilégios)
   - [Admin](#admin)

# Banco de dados
Um banco de dados é um sistema usado para armazenar, organizar e gerenciar informações de forma estruturada, permitindo acesso rápido e eficiente. Ele pode ser usado para guardar dados como nomes, números, ou qualquer outro tipo de informação que você queira acessar ou analisar no futuro.

# Diferenças entre SQL e NoSql

- **SQL(structure query language)**:SQL é uma linguagem Bancos de dados relacionais;usada para verificar, inserir, remover, alterar dados dentro de um banco de dados, usam tabelas estruturadas com linhas e colunas; seguem esquemas rígidos (ex: MySQL, PostgreSQL).  

- **NoSQL**: Bancos de dados não relacionais; armazenam dados de forma flexível (documentos, grafos, etc.); ideais para dados não estruturados ou em constante mudança (ex: MongoDB, Cassandra).

![docker](./img/sqlXnosql.png)


# DBMS

- **MySQL**  
- **Oracle**  
- **Microsoft Access**  
- **PostgreSQL**  
- **MariaDB**  
- **Microsoft SQL Server**

Um **DBMS** (Sistema de Gerenciamento de Banco de Dados) é um software que facilita diversas operações relacionadas a bancos de dados, como:  
- Realização de backups para proteger seus dados;  
- Importação e exportação de tabelas;  
- Integração com outras aplicações;  
- Suporte ao uso de linguagens de programação.  

A escolha do DBMS depende do projeto e de suas necessidades específicas, como escalabilidade, compatibilidade ou custo-benefício.

# SQL

**SQL** (Structured Query Language) é uma linguagem de programação especializada em gerenciar e manipular bancos de dados relacionais. Ela é amplamente utilizada para interagir com bancos de dados, permitindo criar, consultar, atualizar e excluir dados de maneira eficiente e estruturada.

### Principais funcionalidades do SQL:

1. **Definir estrutura de dados (DDL - Data Definition Language):**
   - Criar tabelas, colunas e outros objetos no banco de dados.
   - Alterar ou excluir estruturas existentes.
   - Exemplos:
     ```sql
     CREATE TABLE usuarios (
         id INT PRIMARY KEY,
         nome VARCHAR(50),
         email VARCHAR(100)
     );

     ALTER TABLE usuarios ADD idade INT;

     DROP TABLE usuarios;
     ```

2. **Manipular dados (DML - Data Manipulation Language):**
   - Inserir, atualizar ou excluir dados em tabelas.
   - Exemplos:
     ```sql
     INSERT INTO usuarios (id, nome, email) VALUES (1, 'João', 'joao@email.com');

     UPDATE usuarios SET nome = 'João Silva' WHERE id = 1;

     DELETE FROM usuarios WHERE id = 1;
     ```

3. **Consultar dados (DQL - Data Query Language):**
   - Realizar buscas específicas em tabelas.
   - Exemplos:
     ```sql
     SELECT * FROM usuarios;

     SELECT nome, email FROM usuarios WHERE idade > 18;
     ```

4. **Controlar permissões e transações (DCL e TCL):**
   - Gerenciar usuários, permissões e segurança do banco.
   - Garantir integridade e controle de transações.
   - Exemplos:
     ```sql
     GRANT SELECT, INSERT ON usuarios TO 'usuarioX';
     ROLLBACK;
     ```

### Principais características do SQL:
- **Padronização:** Segue normas definidas pelo ANSI/ISO, o que facilita a portabilidade entre sistemas de banco de dados (com algumas variações específicas em MySQL, PostgreSQL, SQL Server, etc.).
- **Versatilidade:** Suporta operações complexas, desde consultas básicas até junções, agrupamentos e cálculos agregados.
- **Foco em bancos relacionais:** Trabalha com dados organizados em tabelas relacionadas entre si.

### Exemplos de bancos de dados que utilizam SQL:
- **MySQL**
- **PostgreSQL**
- **SQLite**
- **Oracle Database**
- **Microsoft SQL Server**

SQL é uma ferramenta essencial para desenvolvedores, analistas de dados e administradores de banco de dados. Ela é a base para manipular dados em sistemas que armazenam informações estruturadas.
# Informações dentro de uma tabela
Uma tabela em um banco de dados é uma estrutura que organiza os dados em linhas e colunas, semelhante a uma planilha. Cada tabela é projetada para armazenar informações relacionadas a um tema ou entidade, como "clientes", "produtos" ou "vendas". 


### Informações contidas em uma tabela:
1. **Colunas (Atributos):**
   - Representam as categorias de dados ou características.
   - Cada coluna tem um **nome** e um **tipo de dado**, como:
     - `INT` (números inteiros)
     - `VARCHAR` (texto de comprimento variável)
     - `DATE` (datas)
     - `BOOLEAN` (verdadeiro/falso)
   - Exemplo de colunas para uma tabela de clientes:
     - `id` (identificador único)
     - `nome`
     - `email`
     - `telefone`

2. **Linhas (Registros):**
   - Cada linha contém um registro único com valores correspondentes às colunas.
   - Representa uma instância real do dado armazenado.
   - Exemplo de registros:
     ```
     1 | João Silva   | joao@email.com    | 123456789
     2 | Maria Souza  | maria@email.com   | 987654321
     ```

3. **Chave Primária (Primary Key):**
   - Um atributo ou combinação de atributos que identificam unicamente cada registro na tabela.
   - Exemplo:
     - Na tabela de clientes, a coluna `id` pode ser a chave primária.

4. **Chave Estrangeira (Foreign Key):**
   - Um atributo que estabelece um relacionamento entre tabelas.
   - Refere-se a uma chave primária em outra tabela.
   - Exemplo:
     - Na tabela de vendas, a coluna `cliente_id` pode referenciar o `id` na tabela de clientes.

5. **Restrições (Constraints):**
   - Regras aplicadas às colunas para garantir a integridade dos dados.
   - Exemplos:
     - `NOT NULL`: A coluna não pode conter valores nulos.
     - `UNIQUE`: Garante que os valores em uma coluna sejam únicos.
     - `CHECK`: Restringe valores permitidos.
     - `DEFAULT`: Define um valor padrão para a coluna.

6. **Metadados:**
   - Informações sobre a tabela e suas colunas, como:
     - Nome da tabela.
     - Nomes das colunas.
     - Tipos de dados.
     - Restrições aplicadas.

7. **Índices:**
   - Estruturas que melhoram a velocidade das operações de busca e consulta.
   - Um índice pode ser criado em uma ou mais colunas.

### Exemplo de uma tabela "Clientes":
| id  | nome        | email              | telefone   | data_cadastro |
|------|-------------|--------------------|------------|---------------|
| 1    | João Silva  | joao@email.com    | 123456789  | 2023-12-01    |
| 2    | Maria Souza | maria@email.com   | 987654321  | 2023-12-02    |

### Resumo:
- **Colunas**: Representam os tipos de dados armazenados.
- **Linhas**: Contêm os registros reais.
- **Chaves**: Garantem a identificação e a relação entre dados.
- **Restrições e índices**: Mantêm a integridade e a eficiência da tabela.

# Tabelas relacionadas e Keys

O relacionamento entre tabelas em um banco de dados é baseado no uso de **chaves primárias** (Primary Keys) e **chaves estrangeiras** (Foreign Keys). Essas chaves são usadas para estabelecer ligações entre tabelas e garantir a integridade dos dados.

---

### **Tipos de Chaves:**

1. **Chave Primária (Primary Key):**
   - Identifica exclusivamente cada registro em uma tabela.
   - Deve ser única e não pode conter valores nulos.
   - Exemplo:
     ```sql
     CREATE TABLE clientes (
         id INT PRIMARY KEY,
         nome VARCHAR(50),
         email VARCHAR(100)
     );
     ```

2. **Chave Estrangeira (Foreign Key):**
   - Cria um vínculo entre uma coluna de uma tabela e a chave primária de outra tabela.
   - Garante que os dados referenciados existam na tabela original.
   - Exemplo:
     ```sql
     CREATE TABLE pedidos (
         id INT PRIMARY KEY,
         cliente_id INT,
         valor DECIMAL(10, 2),
         FOREIGN KEY (cliente_id) REFERENCES clientes(id)
     );
     ```

---

### **Tipos de Relacionamento entre Tabelas:**

1. **Relacionamento Um-para-Um (1:1):**
   - Cada registro em uma tabela está relacionado a um único registro em outra tabela.
   - Exemplo: Tabela de **clientes** e **endereços detalhados**.
     ```sql
     CREATE TABLE clientes (
         id INT PRIMARY KEY,
         nome VARCHAR(50)
     );

     CREATE TABLE enderecos (
         id INT PRIMARY KEY,
         cliente_id INT UNIQUE,
         endereco VARCHAR(200),
         FOREIGN KEY (cliente_id) REFERENCES clientes(id)
     );
     ```

2. **Relacionamento Um-para-Muitos (1:N):**
   - Um registro em uma tabela está relacionado a vários registros em outra tabela.
   - Exemplo: Um cliente pode fazer vários pedidos.
     ```sql
     CREATE TABLE pedidos (
         id INT PRIMARY KEY,
         cliente_id INT,
         valor DECIMAL(10, 2),
         FOREIGN KEY (cliente_id) REFERENCES clientes(id)
     );
     ```

3. **Relacionamento Muitos-para-Muitos (N:M):**
   - Muitos registros em uma tabela estão relacionados a muitos registros em outra tabela.
   - Requer uma **tabela intermediária** para gerenciar o relacionamento.
   - Exemplo: Produtos e pedidos (um pedido pode conter vários produtos, e um produto pode estar em vários pedidos).
     ```sql
     CREATE TABLE produtos (
         id INT PRIMARY KEY,
         nome VARCHAR(50)
     );

     CREATE TABLE pedidos_produtos (
         pedido_id INT,
         produto_id INT,
         quantidade INT,
         FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
         FOREIGN KEY (produto_id) REFERENCES produtos(id)
     );
     ```

---

### **Exemplo Prático:**

#### Tabela `clientes`:
| id  | nome        | email              |
|------|-------------|--------------------|
| 1    | João Silva  | joao@email.com    |
| 2    | Maria Souza | maria@email.com   |

#### Tabela `pedidos`:
| id  | cliente_id | valor    |
|------|------------|----------|
| 101  | 1          | 150.00  |
| 102  | 2          | 200.00  |
| 103  | 1          | 75.00   |

Neste exemplo:
- A coluna `cliente_id` na tabela `pedidos` é uma **chave estrangeira** que referencia a coluna `id` da tabela `clientes`.
- O cliente "João Silva" (ID 1) tem dois pedidos associados (IDs 101 e 103).

---

### **Vantagens dos Relacionamentos:**
1. **Organização:** Permite estruturar os dados em tabelas menores e mais específicas.
2. **Redução de Redundância:** Evita duplicação de dados, melhorando a eficiência.
3. **Consistência:** Garante a integridade referencial com o uso de chaves estrangeiras.
4. **Flexibilidade:** Facilita consultas complexas com **JOINs**.

---

### **Consultando Dados Relacionados:**
Você pode usar consultas SQL para combinar informações de tabelas relacionadas. Exemplo:
```sql
SELECT clientes.nome, pedidos.valor
FROM clientes
JOIN pedidos ON clientes.id = pedidos.cliente_id;
```

Resultado:
| nome        | valor    |
|-------------|----------|
| João Silva  | 150.00   |
| Maria Souza | 200.00   |
| João Silva  | 75.00    |

Isso mostra como as tabelas e as chaves se conectam para formar uma base de dados relacional poderosa e bem estruturada.

# USE e SELECT

Aqui está uma explicação sobre os comandos **`USE`** e **`SELECT`** no SQL:

---

### **1. Comando `USE`**

O comando **`USE`** é usado para selecionar um banco de dados específico dentro de um servidor de banco de dados. Após executar o comando, todas as consultas subsequentes (como `SELECT`, `INSERT`, etc.) serão aplicadas a esse banco de dados.

#### **Sintaxe:**
```sql
USE nome_do_banco_de_dados;
```

#### **Exemplo:**
1. Suponha que no servidor de banco de dados existem os bancos:
   - `loja`
   - `escola`
2. Para trabalhar com o banco de dados `loja`:
   ```sql
   USE loja;
   ```

Após isso, qualquer consulta será aplicada no banco `loja`. Por exemplo:
```sql
SELECT * FROM produtos;
```
Este comando buscará dados da tabela `produtos` no banco `loja`. O `*` seleciona todas as colunas.

---

### **2. Comando `SELECT`**

O comando **`SELECT`** é usado para consultar e recuperar dados de tabelas em um banco de dados. Ele permite visualizar, filtrar e organizar as informações armazenadas.

#### **Sintaxe:**
```sql
SELECT colunas FROM tabela WHERE condição;
```

- **`colunas`**: Especifica as colunas a serem retornadas. Pode ser um nome de coluna específico ou `*` para todas as colunas.
- **`tabela`**: Nome da tabela de onde os dados serão recuperados.
- **`WHERE condição`** (opcional): Filtra os dados com base em critérios.

---

#### **Exemplo Simples:**
Considere uma tabela chamada `clientes`:
| id  | nome       | email             |
|------|------------|-------------------|
| 1    | João Silva | joao@email.com   |
| 2    | Maria Souza| maria@email.com  |

1. Selecionar todas as colunas:
   ```sql
   SELECT * FROM clientes;
   ```
   **Resultado:**
   | id  | nome       | email             |
   |------|------------|-------------------|
   | 1    | João Silva | joao@email.com   |
   | 2    | Maria Souza| maria@email.com  |

2. Selecionar colunas específicas:
   ```sql
   SELECT nome, email FROM clientes;
   ```
   **Resultado:**
   | nome        | email             |
   |-------------|-------------------|
   | João Silva  | joao@email.com    |
   | Maria Souza | maria@email.com   |

---

#### **Usando Filtros (`WHERE`):**
Para retornar apenas clientes com o ID igual a 1:
```sql
SELECT * FROM clientes WHERE id = 1;
```
**Resultado:**
| id  | nome       | email             |
|------|------------|-------------------|
| 1    | João Silva | joao@email.com   |

---

#### **Ordenando Resultados (`ORDER BY`):**
Para listar os clientes em ordem alfabética:
```sql
SELECT * FROM clientes ORDER BY nome;
```

---

#### **Limitando Resultados (`LIMIT`):**
Para retornar apenas o primeiro cliente:
```sql
SELECT * FROM clientes LIMIT 1;
```
**Resultado:**
| id  | nome       | email             |
|------|------------|-------------------|
| 1    | João Silva | joao@email.com   |

---

### **Diferenças entre `USE` e `SELECT`**
| Comando | Função                                                                 |
|---------|------------------------------------------------------------------------|
| `USE`   | Seleciona um banco de dados para trabalhar.                            |
| `SELECT`| Recupera e exibe dados de uma tabela do banco de dados selecionado.    |

# ORDER BY

O comando **`ORDER BY`** no SQL é usado para ordenar os registros retornados por uma consulta em ordem crescente ou decrescente, com base em uma ou mais colunas.

---

### **Como Funciona o `ORDER BY`?**

#### **Sintaxe:**
```sql
SELECT colunas
FROM tabela
ORDER BY coluna [ASC | DESC];
```

- **`coluna`**: A coluna usada para ordenar os dados.
- **`ASC`**: Ordena em ordem crescente (padrão, caso não seja especificado).
- **`DESC`**: Ordena em ordem decrescente.

---

### **Exemplo Prático**

Considere a tabela `produtos`:
| id  | nome       | preco  |
|------|------------|--------|
| 1    | Notebook   | 3000.00|
| 2    | Teclado    | 100.00 |
| 3    | Monitor    | 800.00 |
| 4    | Mouse      | 50.00  |

#### **Ordenar em Ordem Crescente (Padrão):**
Para listar os produtos em ordem crescente de preço:
```sql
SELECT * FROM produtos
ORDER BY preco;
```
**Resultado:**
| id  | nome       | preco  |
|------|------------|--------|
| 4    | Mouse      | 50.00  |
| 2    | Teclado    | 100.00 |
| 3    | Monitor    | 800.00 |
| 1    | Notebook   | 3000.00|

---

#### **Ordenar em Ordem Decrescente:**
Para listar os produtos em ordem decrescente de preço:
```sql
SELECT * FROM produtos
ORDER BY preco DESC;
```
**Resultado:**
| id  | nome       | preco  |
|------|------------|--------|
| 1    | Notebook   | 3000.00|
| 3    | Monitor    | 800.00 |
| 2    | Teclado    | 100.00 |
| 4    | Mouse      | 50.00  |

---

#### **Ordenar por Várias Colunas:**
Para ordenar primeiro por preço (crescente) e, em caso de empate, por nome (crescente):
```sql
SELECT * FROM produtos
ORDER BY preco ASC, nome ASC;
```
---

### **Uso Combinado com Outros Comandos**

1. **Com Filtros (`WHERE`):**
   ```sql
   SELECT * FROM produtos
   WHERE preco > 100
   ORDER BY nome;
   ```
   Isso retorna os produtos com preço maior que 100, ordenados pelo nome em ordem alfabética.

2. **Com Limitação de Resultados (`LIMIT`):**
   Para retornar os 2 produtos mais caros:
   ```sql
   SELECT * FROM produtos
   ORDER BY preco DESC
   LIMIT 2;
   ```
   **Resultado:**
   | id  | nome       | preco  |
   |------|------------|--------|
   | 1    | Notebook   | 3000.00|
   | 3    | Monitor    | 800.00 |

---

### **Resumo do `ORDER BY`:**
1. Permite ordenar os dados retornados.
2. Pode ser usado com uma ou mais colunas.
3. Suporta ordem crescente (`ASC`) ou decrescente (`DESC`).
4. Facilita a organização de resultados, especialmente em grandes conjuntos de dados.

# WHERE

O comando **`WHERE`** no SQL é usado para filtrar os registros de uma tabela com base 
em condições específicas. Ele permite que você selecione apenas os registros que atendam a um critério.
Ou seja consigo filtrar qualquer linha dentro de uma coluna.

---

### **Como Funciona o `WHERE`?**

#### **Sintaxe:**
```sql
SELECT colunas
FROM tabela
WHERE condição;
```

- **`colunas`**: As colunas que você deseja consultar.
- **`tabela`**: A tabela de onde os dados serão obtidos.
- **`condição`**: O critério usado para filtrar os resultados.

---

### **Tipos de Condições no `WHERE`:**

1. **Operadores Comparativos:**
   - `=`: Igual
   - `<>` ou `!=`: Diferente
   - `<`: Menor
   - `>`: Maior
   - `<=`: Menor ou igual
   - `>=`: Maior ou igual

2. **Operadores Lógicos:**
   - `AND`: Todas as condições devem ser verdadeiras.
   - `OR`: Pelo menos uma condição deve ser verdadeira.
   - `NOT`: Inverte o resultado (negação).

3. **Outros Operadores:**
   - `LIKE`: Usado para buscas com padrões.
   - `IN`: Verifica se o valor está em uma lista.
   - `BETWEEN`: Seleciona valores dentro de um intervalo.
   - `IS NULL`: Verifica se o valor é `NULL`.

---

### **Exemplo Prático:**

Considere a tabela `clientes`:
| id  | nome       | idade | cidade        |
|------|------------|-------|---------------|
| 1    | João Silva | 25    | São Paulo     |
| 2    | Maria Souza| 30    | Rio de Janeiro|
| 3    | Pedro Lima | 35    | Belo Horizonte|
| 4    | Ana Costa  | 28    | São Paulo     |

---

#### **1. Filtrar por Igualdade:**
Selecionar clientes da cidade de "São Paulo":
```sql
SELECT * FROM clientes
WHERE cidade = 'São Paulo';
```
**Resultado:**
| id  | nome       | idade | cidade    |
|------|------------|-------|-----------|
| 1    | João Silva | 25    | São Paulo |
| 4    | Ana Costa  | 28    | São Paulo |

---

#### **2. Filtrar por Intervalo (`BETWEEN`):**
Selecionar clientes com idade entre 25 e 30 anos:
```sql
SELECT * FROM clientes
WHERE idade BETWEEN 25 AND 30;
```
**Resultado:**
| id  | nome       | idade | cidade        |
|------|------------|-------|---------------|
| 1    | João Silva | 25    | São Paulo     |
| 2    | Maria Souza| 30    | Rio de Janeiro|
| 4    | Ana Costa  | 28    | São Paulo     |

---

#### **3. Usar Padrões com `LIKE`:**
Selecionar clientes cujo nome começa com "A":
```sql
SELECT * FROM clientes
WHERE nome LIKE 'A%';
```
- `%`: Representa zero ou mais caracteres.
- Resultado:
  | id  | nome      | idade | cidade    |
  |------|-----------|-------|-----------|
  | 4    | Ana Costa | 28    | São Paulo |

---

#### **4. Combinar Condições com `AND`:**
Selecionar clientes com idade maior que 25 **e** da cidade "São Paulo":
```sql
SELECT * FROM clientes
WHERE idade > 25 AND cidade = 'São Paulo';
```
**Resultado:**
| id  | nome      | idade | cidade    |
|------|-----------|-------|-----------|
| 4    | Ana Costa | 28    | São Paulo |

---

#### **5. Usar Listas com `IN`:**
Selecionar clientes das cidades "São Paulo" e "Rio de Janeiro":
```sql
SELECT * FROM clientes
WHERE cidade IN ('São Paulo', 'Rio de Janeiro');
```
**Resultado:**
| id  | nome       | idade | cidade        |
|------|------------|-------|---------------|
| 1    | João Silva | 25    | São Paulo     |
| 2    | Maria Souza| 30    | Rio de Janeiro|
| 4    | Ana Costa  | 28    | São Paulo     |

---

### **Resumo do `WHERE`:**
- Filtra os registros de acordo com critérios.
- Suporta operadores comparativos, lógicos, padrões e listas.
- É uma ferramenta poderosa para restringir resultados em consultas SQL.

# Variações do where
O comando **`WHERE`** no SQL é extremamente versátil e oferece diversas variações para filtrar os resultados de consultas. Ele pode ser combinado com diferentes operadores e condições para construir consultas mais avançadas. Aqui estão as principais variações e formas de uso:

---

### **1. Operadores de Comparação**
Os operadores básicos usados com **`WHERE`** para comparar valores são:

| Operador | Descrição                 | Exemplo                                |
|----------|---------------------------|----------------------------------------|
| `=`      | Igual a                   | `WHERE idade = 30`                    |
| `<>`     | Diferente de              | `WHERE idade <> 30`                   |
| `>`      | Maior que                 | `WHERE idade > 30`                    |
| `<`      | Menor que                 | `WHERE idade < 30`                    |
| `>=`     | Maior ou igual a          | `WHERE idade >= 30`                   |
| `<=`     | Menor ou igual a          | `WHERE idade <= 30`                   |

---

### **2. Combinação de Condições com `AND` e `OR`**
#### **Exemplo com `AND` (Ambas condições devem ser verdadeiras):**
```sql
SELECT * FROM clientes
WHERE idade > 18 AND cidade = 'São Paulo';
```

#### **Exemplo com `OR` (Pelo menos uma condição deve ser verdadeira):**
```sql
SELECT * FROM clientes
WHERE cidade = 'São Paulo' OR cidade = 'Rio de Janeiro';
```

---

### **3. Filtros de Valores com `IN`**
Usado para verificar se um valor está em uma lista específica:
```sql
SELECT * FROM produtos
WHERE categoria IN ('Eletrônicos', 'Roupas', 'Livros');
```

---

### **4. Intervalos com `BETWEEN`**
Filtra valores dentro de um intervalo, inclusive os extremos:
```sql
SELECT * FROM vendas
WHERE data BETWEEN '2024-01-01' AND '2024-12-31';
```

---

### **5. Filtros de Nulos com `IS NULL` e `IS NOT NULL`**
#### **Filtrar valores nulos:**
```sql
SELECT * FROM clientes
WHERE telefone IS NULL;
```

#### **Filtrar valores não nulos:**
```sql
SELECT * FROM clientes
WHERE telefone IS NOT NULL;
```

---

### **6. Busca por Padrões com `LIKE`**
Usado para pesquisar padrões em strings:
| Padrão          | Descrição                         | Exemplo                          |
|------------------|-----------------------------------|-----------------------------------|
| `%`             | Qualquer sequência de caracteres | `WHERE nome LIKE 'Jo%'`          |
| `_`             | Um único caractere qualquer      | `WHERE nome LIKE '_aria'`        |

#### **Exemplo de Busca com `LIKE`:**
```sql
SELECT * FROM clientes
WHERE nome LIKE '%Silva';
```

---

### **7. Negação de Condições com `NOT`**
Inverte o resultado da condição:
```sql
SELECT * FROM clientes
WHERE NOT cidade = 'São Paulo';
```

---

### **8. Condições Baseadas em Subconsultas**
Filtra resultados com base nos valores retornados por uma subconsulta:
```sql
SELECT * FROM clientes
WHERE id IN (SELECT id_cliente FROM pedidos WHERE valor > 1000);
```

---

### **9. Condições com Operadores Lógicos Avançados**
#### **Exemplo com `EXISTS`:**
Verifica se uma subconsulta retorna algum resultado:
```sql
SELECT * FROM clientes
WHERE EXISTS (SELECT 1 FROM pedidos WHERE clientes.id = pedidos.id_cliente);
```

#### **Exemplo com `ALL`:**
Compara valores com todos os resultados de uma subconsulta:
```sql
SELECT * FROM produtos
WHERE preco > ALL (SELECT preco FROM produtos WHERE categoria = 'Promoção');
```

#### **Exemplo com `ANY`:**
Compara valores com pelo menos um resultado de uma subconsulta:
```sql
SELECT * FROM produtos
WHERE preco > ANY (SELECT preco FROM produtos WHERE categoria = 'Promoção');
```

---

### **10. Combinação com `CASE` para Condições Personalizadas**
Embora não faça parte diretamente do **`WHERE`**, você pode usar **`CASE`** para personalizar condições:
```sql
SELECT id, 
       CASE 
           WHEN cidade = 'São Paulo' THEN 'SP'
           WHEN cidade = 'Rio de Janeiro' THEN 'RJ'
           ELSE 'Outra' 
       END AS estado
FROM clientes;
```
---

# Modificando uma coluna

Para **modificar uma coluna** em uma tabela no SQL, você pode usar o comando **`ALTER TABLE`** combinado com **`MODIFY`** (em MySQL) ou **`ALTER COLUMN`** (em outros bancos de dados, como PostgreSQL ou SQL Server). Isso permite alterar características como o tipo de dados, tamanho, ou até mesmo adicionar ou remover restrições.

---

### **Como Funciona o `ALTER TABLE` para Modificar uma Coluna?**

#### **Sintaxe Geral:**
- **MySQL:**
  ```sql
  ALTER TABLE nome_tabela
  MODIFY nome_coluna novo_tipo [opções];
  ```

- **PostgreSQL / SQL Server:**
  ```sql
  ALTER TABLE nome_tabela
  ALTER COLUMN nome_coluna SET DATA TYPE novo_tipo;
  ```

---

### **Exemplo Prático**

Considere a tabela `clientes`:
| id  | nome       | idade | cidade        |
|------|------------|-------|---------------|
| 1    | João Silva | 25    | São Paulo     |
| 2    | Maria Souza| 30    | Rio de Janeiro|

1. **Alterar o Tipo de Dados:**
   - Mudar a coluna `idade` para aceitar valores decimais:
   - **MySQL:**
     ```sql
     ALTER TABLE clientes
     MODIFY idade DECIMAL(5,2);
     ```
   - **PostgreSQL / SQL Server:**
     ```sql
     ALTER TABLE clientes
     ALTER COLUMN idade TYPE DECIMAL(5,2);
     ```

---

2. **Alterar o Tamanho de uma Coluna:**
   - Aumentar o tamanho da coluna `nome` para 150 caracteres:
   ```sql
   ALTER TABLE clientes
   MODIFY nome VARCHAR(150);
   ```

---

3. **Renomear uma Coluna:**
   - Renomear a coluna `cidade` para `localidade`:
   - **MySQL / PostgreSQL:**
     ```sql
     ALTER TABLE clientes
     RENAME COLUMN cidade TO localidade;
     ```

---

4. **Adicionar ou Remover Restrições:**
   - Tornar a coluna `idade` obrigatória:
     ```sql
     ALTER TABLE clientes
     MODIFY idade INT NOT NULL;
     ```

---

5. **Alterar o Valor Padrão de uma Coluna:**
   - Definir o valor padrão para `idade` como 18:
     ```sql
     ALTER TABLE clientes
     ALTER COLUMN idade SET DEFAULT 18;
     ```

   - Remover o valor padrão:
     ```sql
     ALTER TABLE clientes
     ALTER COLUMN idade DROP DEFAULT;
     ```

---

### **Cuidados ao Modificar Colunas**
1. **Dados Existentes:** Alterações podem afetar os dados já armazenados. Por exemplo, se você reduzir o tamanho de uma coluna, valores maiores podem ser truncados.
2. **Backups:** Sempre faça backup antes de modificar colunas importantes.
3. **Tipos Incompatíveis:** Alterar o tipo de dados pode causar erros se os valores existentes não forem compatíveis.

# Adicionar uma coluna

Adicionar uma coluna em uma tabela no SQL pode ser feito com o comando **`ALTER TABLE`** combinado com **`ADD`**. Isso permite incluir novas colunas a uma tabela já existente, especificando o nome da coluna, o tipo de dados e, opcionalmente, restrições.

---

### **Como Adicionar uma Coluna?**

#### **Sintaxe Geral:**
```sql
ALTER TABLE nome_tabela
ADD nome_coluna tipo_de_dado [opções];
```

- **`nome_tabela`**: O nome da tabela onde a nova coluna será adicionada.
- **`nome_coluna`**: O nome da nova coluna.
- **`tipo_de_dado`**: O tipo de dados da nova coluna (por exemplo, `VARCHAR`, `INT`, `DATE`, etc.).
- **`opções`**: Qualquer restrição adicional, como `NOT NULL`, `DEFAULT`, etc.

---

### **Exemplos Práticos**

Considere a tabela `clientes`:
| id  | nome       | idade |
|------|------------|-------|
| 1    | João Silva | 25    |
| 2    | Maria Souza| 30    |

#### **1. Adicionar uma Coluna Simples:**
Adicionar uma coluna `cidade` do tipo `VARCHAR` com até 100 caracteres:
```sql
ALTER TABLE clientes
ADD cidade VARCHAR(100);
```

Resultado da tabela após a alteração:
| id  | nome       | idade | cidade |
|------|------------|-------|--------|
| 1    | João Silva | 25    | NULL   |
| 2    | Maria Souza| 30    | NULL   |

---

#### **2. Adicionar uma Coluna com Valor Padrão:**
Adicionar a coluna `estado` com valor padrão `SP`:
```sql
ALTER TABLE clientes
ADD estado VARCHAR(2) DEFAULT 'SP';
```

Resultado da tabela após a alteração:
| id  | nome       | idade | cidade | estado |
|------|------------|-------|--------|--------|
| 1    | João Silva | 25    | NULL   | SP     |
| 2    | Maria Souza| 30    | NULL   | SP     |

---

#### **3. Adicionar uma Coluna com Restrição `NOT NULL`:**
Adicionar uma coluna `email` que não pode ser nula:
```sql
ALTER TABLE clientes
ADD email VARCHAR(150) NOT NULL;
```
> **Nota:** Se a tabela já tiver registros, o banco de dados pode exigir que você insira um valor padrão ou preencha os valores da nova coluna para os registros existentes.

---

#### **4. Adicionar Múltiplas Colunas de Uma Vez:**
Adicionar as colunas `telefone` e `data_cadastro`:
```sql
ALTER TABLE clientes
ADD telefone VARCHAR(15),
ADD data_cadastro DATE;
```

---

### **Cuidados ao Adicionar Colunas**
1. **Impacto em Dados Existentes:** Ao adicionar uma coluna sem valor padrão, as células serão preenchidas com `NULL` para os registros existentes.
2. **Planejamento:** Certifique-se de que a nova coluna é necessária e definida corretamente para evitar alterações posteriores.
3. **Backups:** Sempre faça um backup da tabela antes de realizar alterações estruturais.

Adicionar uma nova coluna com um cálculo, como uma porcentagem, pode ser feito de duas maneiras dependendo do banco de dados e dos requisitos:

---

### **1. Criar uma Coluna Calculada (Virtual/Derivada)**

Alguns bancos de dados permitem criar colunas calculadas, que são baseadas em outros valores da tabela. Essas colunas não armazenam os dados fisicamente; o valor é calculado dinamicamente sempre que consultado.

#### **MySQL (Coluna Gerada/Virtual):**
```sql
ALTER TABLE vendas
ADD porcentagem DECIMAL(5,2) AS (quantidade / total * 100);
```

- **Exemplo:** Considere uma tabela `vendas`:
  | id  | quantidade | total | porcentagem |
  |-----|------------|-------|-------------|
  | 1   | 20         | 100   | 20.00       |
  | 2   | 50         | 200   | 25.00       |

---

### **2. Adicionar uma Coluna e Atualizar com Cálculo**
Se você precisa armazenar os valores calculados permanentemente, pode adicionar uma coluna e usar um comando **`UPDATE`** para preencher os valores.

#### **Exemplo Prático:**
Adicionar a coluna e calcular a porcentagem:
1. Adicionar a nova coluna:
   ```sql
   ALTER TABLE vendas
   ADD porcentagem DECIMAL(5,2);
   ```

2. Preencher a nova coluna com o cálculo:
   ```sql
   UPDATE vendas
   SET porcentagem = (quantidade / total * 100);
   ```

- **Exemplo:** Após o comando, a tabela `vendas` pode ficar assim:
  | id  | quantidade | total | porcentagem |
  |-----|------------|-------|-------------|
  | 1   | 20         | 100   | 20.00       |
  | 2   | 50         | 200   | 25.00       |

---

### **3. Usar o Cálculo Apenas em Consultas**
Se você não precisa armazenar a porcentagem permanentemente, pode calcular os valores diretamente na consulta usando **`SELECT`**.

#### **Exemplo Prático:**
```sql
SELECT id, quantidade, total, (quantidade / total * 100) AS porcentagem
FROM vendas;
```

Resultado:
| id  | quantidade | total | porcentagem |
|-----|------------|-------|-------------|
| 1   | 20         | 100   | 20.00       |
| 2   | 50         | 200   | 25.00       |

---

### **Quando Usar Cada Método**
1. **Coluna Calculada (Virtual):** Ideal para valores que mudam frequentemente ou são derivados diretamente de outras colunas. Não ocupa espaço extra.
2. **Coluna Física (Armazenada):** Útil para valores que não mudam frequentemente ou para otimizar consultas em grandes bases de dados.
3. **Cálculo no `SELECT`:** Adequado para cálculos dinâmicos que não precisam ser armazenados.


# AS
O **`AS`** no SQL é usado para criar um **alias** (um nome temporário ou alternativo) para colunas ou tabelas. Ele é útil para tornar os resultados de consultas mais legíveis, criar nomes mais claros ou para manipular valores em consultas complexas.

---

### **Uso do `AS` para Colunas**

Quando você usa **`AS`** em uma coluna, ele renomeia temporariamente essa coluna no resultado da consulta. Isso é especialmente útil ao criar cálculos ou funções que geram valores que não têm nomes claros.

#### **Sintaxe Geral:**
```sql
SELECT coluna_original AS alias
FROM nome_tabela;
```

#### **Exemplo Prático:**
Considere a tabela `vendas`:
| id  | quantidade | total |
|-----|------------|-------|
| 1   | 20         | 100   |
| 2   | 50         | 200   |

Consulta com **`AS`**:
```sql
SELECT quantidade, (quantidade / total * 100) AS porcentagem
FROM vendas;
```

Resultado:
| quantidade | porcentagem |
|------------|-------------|
| 20         | 20.00       |
| 50         | 25.00       |

---

### **Uso do `AS` para Tabelas**

Você também pode usar **`AS`** para criar aliases para tabelas, tornando-as mais fáceis de referenciar, especialmente em consultas com várias tabelas.

#### **Sintaxe Geral:**
```sql
SELECT t1.coluna1, t2.coluna2
FROM tabela1 AS t1
JOIN tabela2 AS t2
ON t1.id = t2.id;
```

#### **Exemplo Prático:**
Considere as tabelas `clientes` e `pedidos`:
- **clientes:** `id, nome`
- **pedidos:** `id_cliente, valor`

Consulta com **`AS`**:
```sql
SELECT c.nome AS cliente, p.valor AS valor_do_pedido
FROM clientes AS c
JOIN pedidos AS p
ON c.id = p.id_cliente;
```

---

### **Benefícios do `AS`**
1. **Legibilidade:** Torna os nomes das colunas ou tabelas mais intuitivos no resultado.
2. **Simplicidade:** Reduz a complexidade em consultas longas, especialmente com tabelas unidas.
3. **Apelidos para Cálculos e Funções:** Permite rotular valores derivados, como cálculos ou concatenações, tornando-os mais compreensíveis.

---

### **Nota Importante**
- O uso de **`AS`** é opcional. Por exemplo, o seguinte é válido:
  ```sql
  SELECT coluna_original alias
  FROM nome_tabela;
  ```
  Mas adicionar **`AS`** melhora a clareza e é uma prática recomendada.



# AND, OR e NOT

Os operadores **`AND`**, **`OR`** e **`NOT`** no SQL são usados para combinar ou negar condições na cláusula **`WHERE`**, permitindo criar consultas mais complexas. Aqui está como cada um funciona:

---

### **1. `AND` (E lógico)**
- **Descrição:** Combina duas ou mais condições, retornando apenas os registros onde **todas as condições sejam verdadeiras**.
- **Sintaxe:**
  ```sql
  SELECT * 
  FROM tabela
  WHERE condição1 AND condição2;
  ```
- **Exemplo:**
  Considere a tabela `clientes`:
  | id  | nome      | idade | cidade       |
  |------|-----------|-------|--------------|
  | 1    | João      | 25    | São Paulo    |
  | 2    | Maria     | 30    | Rio de Janeiro |
  | 3    | Pedro     | 35    | São Paulo    |

  Consulta:
  ```sql
  SELECT * 
  FROM clientes
  WHERE idade > 25 AND cidade = 'São Paulo';
  ```
  **Resultado:**
  | id  | nome      | idade | cidade    |
  |------|-----------|-------|----------|
  | 3    | Pedro     | 35    | São Paulo |

---

### **2. `OR` (OU lógico)**
- **Descrição:** Combina duas ou mais condições, retornando registros onde **pelo menos uma condição seja verdadeira**.
- **Sintaxe:**
  ```sql
  SELECT * 
  FROM tabela
  WHERE condição1 OR condição2;
  ```
- **Exemplo:**
  Usando a mesma tabela de exemplo:
  ```sql
  SELECT * 
  FROM clientes
  WHERE cidade = 'São Paulo' OR idade < 30;
  ```
  **Resultado:**
  | id  | nome      | idade | cidade          |
  |------|-----------|-------|-----------------|
  | 1    | João      | 25    | São Paulo       |
  | 2    | Maria     | 30    | Rio de Janeiro  |
  | 3    | Pedro     | 35    | São Paulo       |

---

### **3. `NOT` (Negação lógica)**
- **Descrição:** Inverte o resultado de uma condição, retornando registros onde **a condição não seja verdadeira**.
- **Sintaxe:**
  ```sql
  SELECT * 
  FROM tabela
  WHERE NOT condição;
  ```
- **Exemplo:**
  ```sql
  SELECT * 
  FROM clientes
  WHERE NOT cidade = 'São Paulo';
  ```
  **Resultado:**
  | id  | nome      | idade | cidade          |
  |------|-----------|-------|-----------------|
  | 2    | Maria     | 30    | Rio de Janeiro  |

---

### **Combinação de `AND`, `OR` e `NOT`**
Esses operadores podem ser combinados para consultas mais avançadas. É importante usar parênteses para evitar ambiguidades e garantir a ordem correta de execução.

#### **Exemplo:**
```sql
SELECT * 
FROM clientes
WHERE (idade > 25 AND cidade = 'São Paulo') OR NOT cidade = 'Rio de Janeiro';
```
**Interpretação:**
- Retorna clientes que:
  1. Têm idade maior que 25 **e** estão em São Paulo; **ou**
  2. Não estão no Rio de Janeiro.

**Resultado:**
| id  | nome      | idade | cidade    |
|------|-----------|-------|----------|
| 1    | João      | 25    | São Paulo |
| 3    | Pedro     | 35    | São Paulo |

---

### **Precedência de Operadores**
1. **`NOT`** é avaliado primeiro.
2. **`AND`** é avaliado em seguida.
3. **`OR`** é avaliado por último.

Se precisar alterar essa ordem, use parênteses para garantir que as condições sejam avaliadas como esperado.

# IN

O operador **`IN`** no SQL é usado para verificar se um valor está presente em uma lista específica de valores. Ele simplifica consultas que precisam comparar um campo com vários valores possíveis, tornando-as mais legíveis e eficientes.

---

### **Sintaxe**
```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna IN (valor1, valor2, valor3, ...);
```

---

### **Como funciona?**
- **`IN`** verifica se o valor de uma coluna corresponde a **qualquer um** dos valores listados.
- É equivalente a usar múltiplas condições com **`OR`**, mas de forma mais concisa.

---

### **Exemplo Básico**
#### **Tabela: `produtos`**
| id  | nome          | categoria       | preco  |
|-----|---------------|-----------------|--------|
| 1   | Notebook      | Eletrônicos     | 3500.00 |
| 2   | Smartphone    | Eletrônicos     | 2500.00 |
| 3   | Camiseta      | Vestuário       | 50.00   |
| 4   | Mesa de Jantar| Móveis          | 800.00  |
| 5   | Geladeira     | Eletrodomésticos| 1200.00 |

#### **Consulta com `IN`:**
```sql
SELECT * 
FROM produtos
WHERE categoria IN ('Eletrônicos', 'Móveis');
```

**Resultado:**
| id  | nome          | categoria       | preco  |
|-----|---------------|-----------------|--------|
| 1   | Notebook      | Eletrônicos     | 3500.00 |
| 2   | Smartphone    | Eletrônicos     | 2500.00 |
| 4   | Mesa de Jantar| Móveis          | 800.00  |

---

### **Comparação com `OR`**
A consulta acima poderia ser escrita usando **`OR`**, mas seria mais longa:
```sql
SELECT * 
FROM produtos
WHERE categoria = 'Eletrônicos' OR categoria = 'Móveis';
```

O **`IN`** torna a consulta mais legível e fácil de manter.

---

### **Uso com Subconsultas**
O **`IN`** também pode ser usado com subconsultas para filtrar valores dinamicamente.

#### **Exemplo:**
```sql
SELECT nome
FROM produtos
WHERE categoria IN (SELECT categoria FROM categorias WHERE ativo = 1);
```
- Neste caso, os valores para o **`IN`** vêm de outra tabela (`categorias`).

---

### **Uso com `NOT IN`**
O **`NOT IN`** retorna os registros cujo valor **não está** na lista fornecida.

#### **Exemplo:**
```sql
SELECT * 
FROM produtos
WHERE categoria NOT IN ('Eletrônicos', 'Móveis');
```

**Resultado:**
| id  | nome       | categoria         | preco   |
|-----|------------|-------------------|---------|
| 3   | Camiseta   | Vestuário         | 50.00   |
| 5   | Geladeira  | Eletrodomésticos  | 1200.00 |

---

### **Limitações do `IN` com Nulos**
Se a lista ou subconsulta usada no **`IN`** contiver valores `NULL`, os registros que avaliam `NULL` serão ignorados. 

#### **Exemplo:**
```sql
SELECT * 
FROM produtos
WHERE categoria IN ('Eletrônicos', NULL);
```
O SQL não retornará produtos com a categoria `NULL`. Para isso, use explicitamente:
```sql
WHERE categoria IS NULL;
```

---

### **Vantagens do `IN`**
- **Legibilidade:** Mais fácil de entender e manter do que várias condições `OR`.
- **Flexibilidade:** Permite usar subconsultas para listas dinâmicas de valores.

# BETWEEN

O operador **`BETWEEN`** no SQL é usado para filtrar registros com base em um intervalo de valores. Ele verifica se o valor de uma coluna está **entre dois valores**, incluindo os limites especificados.

---

### **Sintaxe**
```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna BETWEEN valor1 AND valor2;
```

---

### **Como funciona?**
- Inclui os dois valores limites no intervalo (ou seja, é **inclusivo**).
- Pode ser usado para comparar números, datas ou valores textuais.

---

### **Exemplo Básico**
#### **Tabela: `produtos`**
| id  | nome         | preco   |
|-----|--------------|---------|
| 1   | Notebook     | 3500.00 |
| 2   | Smartphone   | 2500.00 |
| 3   | Camiseta     | 50.00   |
| 4   | Mesa         | 800.00  |
| 5   | Geladeira    | 1200.00 |

#### **Consulta com `BETWEEN`:**
```sql
SELECT * 
FROM produtos
WHERE preco BETWEEN 500 AND 2000;
```

**Resultado:**
| id  | nome      | preco   |
|-----|-----------|---------|
| 4   | Mesa      | 800.00  |
| 5   | Geladeira | 1200.00 |

---

### **Exemplo com Datas**
O **`BETWEEN`** também é útil para filtrar registros com base em intervalos de tempo.

#### **Tabela: `pedidos`**
| id  | cliente   | data_pedido |
|-----|-----------|-------------|
| 1   | João      | 2025-01-01  |
| 2   | Maria     | 2025-01-05  |
| 3   | Pedro     | 2025-01-10  |
| 4   | Ana       | 2025-01-15  |

#### **Consulta:**
```sql
SELECT * 
FROM pedidos
WHERE data_pedido BETWEEN '2025-01-01' AND '2025-01-10';
```

**Resultado:**
| id  | cliente   | data_pedido |
|-----|-----------|-------------|
| 1   | João      | 2025-01-01  |
| 2   | Maria     | 2025-01-05  |
| 3   | Pedro     | 2025-01-10  |

---

### **Exemplo com Texto**
Quando usado em texto, o **`BETWEEN`** compara com base na ordem alfabética.

#### **Tabela: `funcionarios`**
| id  | nome       |
|-----|------------|
| 1   | Ana        |
| 2   | Carlos     |
| 3   | João       |
| 4   | Maria      |
| 5   | Pedro      |

#### **Consulta:**
```sql
SELECT * 
FROM funcionarios
WHERE nome BETWEEN 'Carlos' AND 'Maria';
```

**Resultado:**
| id  | nome       |
|-----|------------|
| 2   | Carlos     |
| 3   | João       |
| 4   | Maria      |

---

### **`NOT BETWEEN`**
O **`NOT BETWEEN`** retorna registros que estão **fora do intervalo**.

#### **Exemplo:**
```sql
SELECT * 
FROM produtos
WHERE preco NOT BETWEEN 500 AND 2000;
```

**Resultado:**
| id  | nome         | preco   |
|-----|--------------|---------|
| 1   | Notebook     | 3500.00 |
| 2   | Smartphone   | 2500.00 |
| 3   | Camiseta     | 50.00   |

---

### **Dicas**
1. **Inclusivo:** O **`BETWEEN`** inclui os valores dos limites. Se não quiser incluir, use operadores como **`>`** ou **`<`**.
   ```sql
   SELECT * 
   FROM produtos
   WHERE preco > 500 AND preco < 2000;
   ```
2. **Com Datas:** Certifique-se de usar o formato correto de data (geralmente `YYYY-MM-DD`).
3. **Texto Sensível:** No caso de texto, o SQL é sensível à ordem alfabética.

# LIKE

O operador **`LIKE`** no SQL é usado para pesquisar padrões em valores de texto dentro de uma tabela. Ele é especialmente útil quando você precisa realizar buscas parciais ou encontrar registros que correspondam a um padrão específico.

---

### **Sintaxe**
```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna LIKE 'padrão';
```

---

### **Padrões do `LIKE`**
1. **`%` (porcentagem)**: Corresponde a qualquer sequência de caracteres (incluindo nenhuma).
2. **`_` (underscore)**: Corresponde a exatamente um único caractere.

---

### **Exemplos de Uso**

#### **Tabela: `clientes`**
| id  | nome           | cidade         |
|-----|----------------|----------------|
| 1   | João Silva     | São Paulo      |
| 2   | Maria Santos   | Salvador       |
| 3   | Ana Carolina   | São Paulo      |
| 4   | Carlos Alberto | Santos         |
| 5   | Marina Souza   | São Luís       |

---

#### **1. Buscar nomes que começam com "Ma"**
```sql
SELECT * 
FROM clientes
WHERE nome LIKE 'Ma%';
```

**Resultado:**
| id  | nome          | cidade    |
|-----|---------------|-----------|
| 2   | Maria Santos  | Salvador  |
| 5   | Marina Souza  | São Luís  |

---

#### **2. Buscar nomes que terminam com "a"**
```sql
SELECT * 
FROM clientes
WHERE nome LIKE '%a';
```

**Resultado:**
| id  | nome           | cidade         |
|-----|----------------|----------------|
| 2   | Maria Santos   | Salvador       |
| 3   | Ana Carolina   | São Paulo      |
| 5   | Marina Souza   | São Luís       |

---

#### **3. Buscar nomes que contêm "Silva"**
```sql
SELECT * 
FROM clientes
WHERE nome LIKE '%Silva%';
```

**Resultado:**
| id  | nome        | cidade         |
|-----|-------------|----------------|
| 1   | João Silva  | São Paulo      |

---

#### **4. Buscar nomes com exatamente 5 caracteres**
```sql
SELECT * 
FROM clientes
WHERE nome LIKE '_____';
```

**Resultado:**
| id  | nome      | cidade   |
|-----|-----------|----------|
| 4   | Carlos    | Santos   |

- Cada **`_`** corresponde a um caractere.

---

### **Combinação de `LIKE` com outros operadores**
Você pode combinar o **`LIKE`** com **`AND`**, **`OR`**, ou outros operadores para criar buscas mais avançadas.

#### **Exemplo:**
```sql
SELECT * 
FROM clientes
WHERE nome LIKE 'Ma%' AND cidade LIKE 'São%';
```

**Resultado:**
| id  | nome          | cidade    |
|-----|---------------|-----------|
| 5   | Marina Souza  | São Luís  |

---

### **`NOT LIKE`**
O **`NOT LIKE`** retorna os registros que **não correspondem** ao padrão.

#### **Exemplo:**
```sql
SELECT * 
FROM clientes
WHERE cidade NOT LIKE 'São%';
```

**Resultado:**
| id  | nome           | cidade    |
|-----|----------------|-----------|
| 2   | Maria Santos   | Salvador  |
| 4   | Carlos Alberto | Santos    |

---

### **Dicas**
1. **Case Sensitivity:**
   - Em muitos sistemas SQL (como MySQL), o **`LIKE`** não diferencia maiúsculas de minúsculas por padrão.
   - Em outros (como PostgreSQL), pode ser necessário usar funções como **`ILIKE`** para buscas que ignorem o case.
2. **Escapando Caracteres Especiais:**
   - Se o valor no banco contiver `%` ou `_`, você pode usar o comando `ESCAPE` para tratar esses caracteres como literais.
   ```sql
   SELECT * 
   FROM clientes
   WHERE nome LIKE '%\%%' ESCAPE '\';
   ```
Cada padrão define um conjunto de cadeias de caracteres. A expressão LIKE retorna verdade se a cadeia_de_caracteres estiver contida no conjunto de cadeias de caracteres representado pelo padrão; como esperado, a expressão NOT LIKE retorna falso quando LIKE retorna verdade, e vice-versa, e a expressão equivalente é NOT (cadeia_de_caracteres LIKE padrão).

Quando o padrão não contém os caracteres percentagem ou sublinhado, o padrão representa apenas a própria cadeia de caracteres; neste caso LIKE atua como o operador igual. No padrão o caractere sublinhado (_) representa (corresponde a) qualquer um único caractere; o caractere percentagem (%) corresponde a qualquer cadeia com zero ou mais caracteres.

Alguns exemplos:

'abc' LIKE 'abc'    verdade
'abc' LIKE 'a%'     verdade
'abc' LIKE '_b_'    verdade
'abc' LIKE 'c'      falso
A correspondência com padrão LIKE sempre abrange toda a cadeia de caracteres. Para haver correspondência com o padrão em qualquer posição da cadeia de caracteres, o padrão deve começar e terminar pelo caractere percentagem.

Para corresponder ao próprio caractere sublinhado ou percentagem, sem corresponder a outros caracteres, estes caracteres devem ser precedidos pelo caractere de escape no padrão. O caractere de escape padrão é a contrabarra, mas pode ser definido um outro caractere através da cláusula ESCAPE. Para corresponder ao próprio caractere de escape, devem ser escritos dois caracteres de escape.

Deve ser observado que a contrabarra também possui significado especial nos literais cadeias de caracteres e, portanto, para escrever em uma constante um padrão contendo uma contrabarra devem ser escritas duas contrabarras no comando SQL. Assim sendo, para escrever um padrão que corresponda ao literal contrabarra é necessário escrever quatro contrabarras no comando, o que pode ser evitado escolhendo um caractere de escape diferente na cláusula ESCAPE; assim a contrabarra deixa de ser um caractere especial para o LIKE (Mas continua sendo especial para o analisador de literais cadeias de caracteres e, por isso, continuam sendo necessárias duas contrabarras).

# IS NULL

O operador **`IS NULL`** no SQL é usado para verificar se o valor de uma coluna é **nulo** (ou seja, não possui nenhum valor atribuído). Valores **NULL** indicam a ausência de um dado em um campo, e não podem ser comparados com operadores como **`=`** ou **`!=`**.

---

### **Por que usar `IS NULL`?**
Um valor **NULL** não é igual a zero, uma string vazia ou um espaço. Ele significa "indefinido" ou "ausente". Para verificar se um valor é nulo, usamos **`IS NULL`**.

---

### **Sintaxe**
```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna IS NULL;
```

Para verificar registros que **não são nulos**, usamos **`IS NOT NULL`**:
```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna IS NOT NULL;
```

---

### **Exemplo Básico**

#### **Tabela: `funcionarios`**
| id  | nome       | departamento   | salario   |
|-----|------------|----------------|-----------|
| 1   | Ana        | TI             | 3000.00   |
| 2   | Carlos     | NULL           | 2500.00   |
| 3   | João       | Vendas         | NULL      |
| 4   | Maria      | RH             | 2800.00   |

---

#### **1. Buscar funcionários sem departamento**
```sql
SELECT * 
FROM funcionarios
WHERE departamento IS NULL;
```

**Resultado:**
| id  | nome    | departamento | salario   |
|-----|---------|--------------|-----------|
| 2   | Carlos  | NULL         | 2500.00   |

---

#### **2. Buscar funcionários com salário definido**
```sql
SELECT * 
FROM funcionarios
WHERE salario IS NOT NULL;
```

**Resultado:**
| id  | nome   | departamento | salario   |
|-----|--------|--------------|-----------|
| 1   | Ana    | TI           | 3000.00   |
| 4   | Maria  | RH           | 2800.00   |

---

### **Combinação com Outros Operadores**

#### **Exemplo com `AND`**
Buscar funcionários do departamento de TI que têm salário:
```sql
SELECT * 
FROM funcionarios
WHERE departamento = 'TI' AND salario IS NOT NULL;
```

---

#### **Exemplo com `OR`**
Buscar funcionários sem departamento ou sem salário:
```sql
SELECT * 
FROM funcionarios
WHERE departamento IS NULL OR salario IS NULL;
```

**Resultado:**
| id  | nome    | departamento | salario   |
|-----|---------|--------------|-----------|
| 2   | Carlos  | NULL         | 2500.00   |
| 3   | João    | Vendas       | NULL      |

---

### **Dicas sobre NULL**
1. **NULL não é comparável diretamente:**
   - `NULL = NULL` retorna **`false`**.
   - Sempre use **`IS NULL`** ou **`IS NOT NULL`**.
2. **Evite surpresas com cálculos:**
   - Se qualquer valor em uma operação matemática for NULL, o resultado também será NULL.
   ```sql
   SELECT salario * 0.10 AS bonus 
   FROM funcionarios;
   ```
   Funcionários com **`salario` NULL** terão o bônus como NULL.

# LIMIT

O **`LIMIT`** no SQL é usado para restringir o número de linhas retornadas em uma consulta. É particularmente útil para exibir uma quantidade específica de resultados, como no caso de paginação ou para visualizar apenas os primeiros registros de um conjunto maior.

---

### **Sintaxe**

#### **Básico:**
```sql
SELECT coluna1, coluna2, ...
FROM tabela
LIMIT quantidade;
```

#### **Com deslocamento (OFFSET):**
Em sistemas como MySQL e PostgreSQL:
```sql
SELECT coluna1, coluna2, ...
FROM tabela
LIMIT quantidade OFFSET inicio;
```

Em sistemas como SQL Server:
```sql
SELECT coluna1, coluna2, ...
FROM tabela
ORDER BY coluna OFFSET inicio ROWS FETCH NEXT quantidade ROWS ONLY;
```

---

### **Exemplo**

#### **Tabela: `produtos`**
| id  | nome         | preco   |
|-----|--------------|---------|
| 1   | Notebook     | 3000.00 |
| 2   | Smartphone   | 1500.00 |
| 3   | Fone de Ouvido | 200.00 |
| 4   | Monitor      | 800.00  |
| 5   | Teclado      | 100.00  |

---

#### **1. Selecionar apenas 3 produtos**
```sql
SELECT * 
FROM produtos
LIMIT 3;
```

**Resultado:**
| id  | nome         | preco   |
|-----|--------------|---------|
| 1   | Notebook     | 3000.00 |
| 2   | Smartphone   | 1500.00 |
| 3   | Fone de Ouvido | 200.00 |

---

#### **2. Usar `OFFSET` para ignorar os 2 primeiros produtos**
```sql
SELECT * 
FROM produtos
LIMIT 3 OFFSET 2;
```

**Resultado:**
| id  | nome         | preco   |
|-----|--------------|---------|
| 3   | Fone de Ouvido | 200.00 |
| 4   | Monitor      | 800.00  |
| 5   | Teclado      | 100.00  |

---

#### **3. Paginação (exemplo com SQL Server)**
Para exibir registros da posição 2 até 4:
```sql
SELECT * 
FROM produtos
ORDER BY id
OFFSET 1 ROWS FETCH NEXT 3 ROWS ONLY;
```

---

### **Dicas sobre `LIMIT`**
1. **Usar com `ORDER BY`:**  
   Sempre combine o **`LIMIT`** com **`ORDER BY`** para garantir que os resultados sejam consistentes. Sem isso, o banco pode retornar linhas em uma ordem imprevisível.
   ```sql
   SELECT * 
   FROM produtos
   ORDER BY preco DESC
   LIMIT 2;
   ```

2. **Compatibilidade entre bancos:**
   - **MySQL e PostgreSQL:** Suportam diretamente `LIMIT` e `OFFSET`.
   - **SQL Server:** Usa `OFFSET ... FETCH` para funcionalidades similares.
   - **Oracle:** Requer `FETCH FIRST` ou subconsultas para limitar linhas.

3. **Paginação em aplicações:**
   O **`LIMIT`** é frequentemente usado em sistemas de paginação para dividir resultados em páginas menores. Por exemplo:
   - Página 1: `LIMIT 10 OFFSET 0` (primeiros 10 registros)
   - Página 2: `LIMIT 10 OFFSET 10` (próximos 10 registros)

# REGEXP

O operador **`REGEXP`** (ou **`RLIKE`**, dependendo do banco de dados) é usado para buscar valores em uma coluna que correspondam a um padrão definido por uma **expressão regular** (regular expression). Ele é útil para realizar buscas avançadas e flexíveis em texto.

---

### **Sintaxe**

```sql
SELECT coluna1, coluna2, ...
FROM tabela
WHERE coluna REGEXP 'padrão';
```

- **`padrão`**: Uma expressão regular que define o critério de correspondência.
- O comportamento pode variar dependendo do banco de dados (MySQL, PostgreSQL, etc.).

---

### **Exemplos**

#### **Tabela: `usuarios`**
| id  | nome       | email                  |
|-----|------------|------------------------|
| 1   | Ana        | ana123@gmail.com       |
| 2   | Carlos     | carlos.mendes@outlook.com |
| 3   | Beatriz    | beatriz@exemplo.org    |
| 4   | João       | joao123@dominio.com.br |

---

#### **1. Encontrar emails que começam com "a"**
```sql
SELECT * 
FROM usuarios
WHERE email REGEXP '^a';
```

**Resultado:**
| id  | nome  | email            |
|-----|-------|------------------|
| 1   | Ana   | ana123@gmail.com |

---

#### **2. Encontrar nomes que terminam com "s"**
```sql
SELECT * 
FROM usuarios
WHERE nome REGEXP 's$';
```

**Resultado:**
| id  | nome    | email                       |
|-----|---------|-----------------------------|
| 2   | Carlos  | carlos.mendes@outlook.com   |

---

#### **3. Buscar emails com números**
```sql
SELECT * 
FROM usuarios
WHERE email REGEXP '[0-9]';
```

**Resultado:**
| id  | nome    | email                  |
|-----|---------|------------------------|
| 1   | Ana     | ana123@gmail.com       |
| 4   | João    | joao123@dominio.com.br |

---

#### **4. Buscar emails com domínios ".com"**
```sql
SELECT * 
FROM usuarios
WHERE email REGEXP '\\.com$';
```

**Resultado:**
| id  | nome    | email                  |
|-----|---------|------------------------|
| 1   | Ana     | ana123@gmail.com       |
| 2   | Carlos  | carlos.mendes@outlook.com |
| 4   | João    | joao123@dominio.com.br |

---

### **Metacaracteres Comuns no REGEXP**

| Metacaractere | Descrição                                      | Exemplo                       |
|---------------|------------------------------------------------|-------------------------------|
| `^`           | Começa com                                    | `^a` (valores que começam com "a") |
| `$`           | Termina com                                   | `s$` (valores que terminam com "s") |
| `.`           | Corresponde a qualquer caractere              | `a.b` (combina "aXb", onde X é qualquer caractere) |
| `*`           | Zero ou mais ocorrências                      | `a*` (combina "a", "aa", ou nada) |
| `+`           | Uma ou mais ocorrências                       | `a+` (combina "a", "aa", mas não vazio) |
| `[]`          | Intervalo de caracteres                       | `[a-z]` (qualquer letra minúscula) |
| `|`           | Alternativa ("ou")                            | `a|b` (valores que contenham "a" ou "b") |
| `()`          | Agrupa expressões                             | `(abc)+` (combina "abc", "abcabc") |
| `\\`          | Escapa caracteres especiais                  | `\\.com` (combina ".com")       |

---

### **Diferenças entre bancos de dados**
1. **MySQL**: Usa **`REGEXP`** e suporte básico para expressões regulares.
2. **PostgreSQL**: Oferece suporte mais robusto com o operador **`~`** (case-sensitive) e **`~*`** (case-insensitive).
3. **Oracle**: Usa **`REGEXP_LIKE`** para trabalhar com regex.
4. **SQL Server**: Não tem suporte nativo a regex; é necessário usar extensões ou CLR.

---

### **Dicas**
1. Certifique-se de usar o padrão correto, pois expressões regulares podem variar ligeiramente entre bancos de dados.
2. Sempre teste suas expressões regulares antes de usá-las em consultas críticas para garantir que retornam os resultados esperados.

# JOIN

O **`JOIN`** no SQL é usado para combinar dados de duas ou mais tabelas com base em uma condição relacionada. Ele permite que você conecte tabelas diferentes para analisar informações que estão armazenadas de forma separada.

---

### **Tipos de JOIN**

1. **`INNER JOIN`**: Retorna apenas os registros que têm correspondência em ambas as tabelas.
2. **`LEFT JOIN`** (ou **`LEFT OUTER JOIN`**): Retorna todos os registros da tabela da esquerda e os registros correspondentes da tabela da direita. Se não houver correspondência, os valores da tabela da direita serão `NULL`.
3. **`RIGHT JOIN`** (ou **`RIGHT OUTER JOIN`**): Retorna todos os registros da tabela da direita e os registros correspondentes da tabela da esquerda. Se não houver correspondência, os valores da tabela da esquerda serão `NULL`.
4. **`FULL JOIN`** (ou **`FULL OUTER JOIN`**): Retorna todos os registros de ambas as tabelas, com valores `NULL` quando não houver correspondência.
5. **`CROSS JOIN`**: Retorna o produto cartesiano entre as tabelas (combina cada linha de uma tabela com cada linha da outra).

---

### **Sintaxe Básica**

```sql
SELECT tabela1.coluna1, tabela2.coluna2, ...
FROM tabela1
[TIPO_DE_JOIN] tabela2
ON tabela1.coluna = tabela2.coluna;
```

- **`TIPO_DE_JOIN`**: Pode ser `INNER JOIN`, `LEFT JOIN`, etc.
- **`ON`**: Especifica a condição que relaciona as tabelas.

---

### **Exemplo Prático**

#### **Tabelas**

**Tabela: `clientes`**
| id_cliente | nome_cliente |
|------------|--------------|
| 1          | Ana          |
| 2          | Carlos       |
| 3          | Beatriz      |

**Tabela: `pedidos`**
| id_pedido | id_cliente | valor |
|-----------|------------|-------|
| 101       | 1          | 500   |
| 102       | 2          | 300   |
| 103       | 4          | 700   |

---

#### **1. INNER JOIN**

Retorna apenas os clientes que fizeram pedidos.

```sql
SELECT clientes.nome_cliente, pedidos.valor
FROM clientes
INNER JOIN pedidos
ON clientes.id_cliente = pedidos.id_cliente;
```

**Resultado:**
| nome_cliente | valor |
|--------------|-------|
| Ana          | 500   |
| Carlos       | 300   |

---

#### **2. LEFT JOIN**

Retorna todos os clientes e seus pedidos (mesmo que não tenham feito nenhum pedido).

```sql
SELECT clientes.nome_cliente, pedidos.valor
FROM clientes
LEFT JOIN pedidos
ON clientes.id_cliente = pedidos.id_cliente;
```

**Resultado:**
| nome_cliente | valor |
|--------------|-------|
| Ana          | 500   |
| Carlos       | 300   |
| Beatriz      | NULL  |

---

#### **3. RIGHT JOIN**

Retorna todos os pedidos e os clientes associados (mesmo que o pedido não tenha um cliente correspondente).

```sql
SELECT clientes.nome_cliente, pedidos.valor
FROM clientes
RIGHT JOIN pedidos
ON clientes.id_cliente = pedidos.id_cliente;
```

**Resultado:**
| nome_cliente | valor |
|--------------|-------|
| Ana          | 500   |
| Carlos       | 300   |
| NULL         | 700   |

---

#### **4. FULL JOIN**

Retorna todos os clientes e pedidos, incluindo casos em que não há correspondência entre as tabelas.

```sql
SELECT clientes.nome_cliente, pedidos.valor
FROM clientes
FULL JOIN pedidos
ON clientes.id_cliente = pedidos.id_cliente;
```

**Resultado:**
| nome_cliente | valor |
|--------------|-------|
| Ana          | 500   |
| Carlos       | 300   |
| Beatriz      | NULL  |
| NULL         | 700   |

---

#### **5. CROSS JOIN**

Retorna o produto cartesiano (todas as combinações possíveis).

```sql
SELECT clientes.nome_cliente, pedidos.valor
FROM clientes
CROSS JOIN pedidos;
```

**Resultado:**
| nome_cliente | valor |
|--------------|-------|
| Ana          | 500   |
| Ana          | 300   |
| Ana          | 700   |
| Carlos       | 500   |
| Carlos       | 300   |
| Carlos       | 700   |
| Beatriz      | 500   |
| Beatriz      | 300   |
| Beatriz      | 700   |

---

### **Dicas para JOIN**

1. **Condições no `ON`:**
   Sempre especifique a condição de união usando `ON`. Sem isso, a consulta pode gerar resultados incorretos.
   ```sql
   ON tabela1.coluna = tabela2.coluna
   ```

2. **Performance:**
   Use índices nas colunas relacionadas para melhorar o desempenho das consultas.

3. **Alias para tabelas:**
   Use apelidos (alias) para tornar o código mais legível:
   ```sql
   SELECT c.nome_cliente, p.valor
   FROM clientes c
   INNER JOIN pedidos p
   ON c.id_cliente = p.id_cliente;
   ```

4. **Evite ambiguidade:**
   Quando as tabelas têm colunas com o mesmo nome, especifique a tabela:
   ```sql
   SELECT clientes.id_cliente, pedidos.id_pedido
   ```

É possível adicionar mais colunas de outras tabelas utilizando mais de um `JOIN` em uma mesma consulta SQL. Isso é útil quando você precisa combinar dados de várias tabelas relacionadas em uma única consulta.

---

### **Como Funciona?**

Você pode realizar múltiplos `JOINs` em uma consulta para trazer colunas de tabelas adicionais. Cada `JOIN` precisa de uma condição que conecte a nova tabela com as anteriores.

---

### **Sintaxe com Múltiplos JOINs**

```sql
SELECT tabela1.coluna1, tabela2.coluna2, tabela3.coluna3, ...
FROM tabela1
JOIN tabela2 ON tabela1.coluna_relacionada = tabela2.coluna_relacionada
JOIN tabela3 ON tabela2.coluna_relacionada = tabela3.coluna_relacionada;
```

---

### **Exemplo Prático**

#### **Tabelas**

**Tabela: `clientes`**
| id_cliente | nome_cliente |
|------------|--------------|
| 1          | Ana          |
| 2          | Carlos       |
| 3          | Beatriz      |

**Tabela: `pedidos`**
| id_pedido | id_cliente | valor |
|-----------|------------|-------|
| 101       | 1          | 500   |
| 102       | 2          | 300   |
| 103       | 4          | 700   |

**Tabela: `produtos`**
| id_produto | id_pedido | descricao       |
|------------|-----------|-----------------|
| 201        | 101       | Smartphone      |
| 202        | 102       | Laptop          |
| 203        | 103       | Fones de ouvido |

---

#### **Consulta com Dois JOINs**

Vamos combinar os dados das três tabelas (`clientes`, `pedidos` e `produtos`) para obter:
- O nome do cliente.
- O valor do pedido.
- A descrição do produto.

```sql
SELECT 
    clientes.nome_cliente, 
    pedidos.valor, 
    produtos.descricao
FROM 
    clientes
JOIN 
    pedidos ON clientes.id_cliente = pedidos.id_cliente
JOIN 
    produtos ON pedidos.id_pedido = produtos.id_pedido;
```

---

#### **Resultado**

| nome_cliente | valor | descricao        |
|--------------|-------|------------------|
| Ana          | 500   | Smartphone       |
| Carlos       | 300   | Laptop           |

---

### **Adicionar Mais Colunas**

Se houver mais tabelas relacionadas, basta adicionar mais `JOINs` e especificar as colunas desejadas.

Por exemplo, se você tiver uma tabela de `fornecedores`:

**Tabela: `fornecedores`**
| id_fornecedor | id_produto | nome_fornecedor |
|---------------|------------|-----------------|
| 301           | 201        | Samsung         |
| 302           | 202        | Dell            |
| 303           | 203        | Sony            |

**Consulta com Três JOINs:**

```sql
SELECT 
    clientes.nome_cliente, 
    pedidos.valor, 
    produtos.descricao, 
    fornecedores.nome_fornecedor
FROM 
    clientes
JOIN 
    pedidos ON clientes.id_cliente = pedidos.id_cliente
JOIN 
    produtos ON pedidos.id_pedido = produtos.id_pedido
JOIN 
    fornecedores ON produtos.id_produto = fornecedores.id_produto;
```

---

#### **Resultado**

| nome_cliente | valor | descricao        | nome_fornecedor |
|--------------|-------|------------------|-----------------|
| Ana          | 500   | Smartphone       | Samsung         |
| Carlos       | 300   | Laptop           | Dell            |

---

### **Dicas para Usar Múltiplos JOINs**

1. **Organize as Condições:**
   Certifique-se de que cada `JOIN` tenha uma condição clara no `ON` para evitar resultados errados ou duplicados.

2. **Alias para Claridade:**
   Use apelidos (`alias`) para as tabelas para manter o código mais legível:
   ```sql
   SELECT c.nome_cliente, p.valor, pr.descricao
   FROM clientes c
   JOIN pedidos p ON c.id_cliente = p.id_cliente
   JOIN produtos pr ON p.id_pedido = pr.id_pedido;
   ```

3. **Verifique a Performance:**
   Múltiplos `JOINs` podem impactar o desempenho da consulta, especialmente em grandes conjuntos de dados. Use índices nas colunas envolvidas no `JOIN`.<br><br><br>


# UNION
O comando `UNION` no SQL é usado para combinar os resultados de duas ou mais consultas em um único conjunto de resultados. Ele remove automaticamente as duplicatas do resultado, a menos que você use explicitamente o comando `UNION ALL`.

---

### **Regras Importantes para Usar UNION**

1. **Número de Colunas:**
   Todas as consultas devem retornar o mesmo número de colunas.

2. **Tipos de Dados:**
   Os tipos de dados das colunas correspondentes em cada consulta devem ser compatíveis.

3. **Ordem das Colunas:**
   A ordem das colunas deve ser a mesma em todas as consultas.

---

### **Sintaxe**

```sql
SELECT coluna1, coluna2, ...
FROM tabela1
UNION
SELECT coluna1, coluna2, ...
FROM tabela2;
```

---

### **Exemplo Prático**

#### **Tabelas**

**Tabela: `clientes_online`**
| id_cliente | nome_cliente |
|------------|--------------|
| 1          | Ana          |
| 2          | Carlos       |

**Tabela: `clientes_loja`**
| id_cliente | nome_cliente |
|------------|--------------|
| 3          | Beatriz      |
| 4          | Daniel       |

#### **Consulta com UNION**

```sql
SELECT id_cliente, nome_cliente
FROM clientes_online
UNION
SELECT id_cliente, nome_cliente
FROM clientes_loja;
```

---

#### **Resultado**

| id_cliente | nome_cliente |
|------------|--------------|
| 1          | Ana          |
| 2          | Carlos       |
| 3          | Beatriz      |
| 4          | Daniel       |

---

### **UNION ALL**

Se você quiser incluir duplicatas no resultado, pode usar o `UNION ALL`.

```sql
SELECT id_cliente, nome_cliente
FROM clientes_online
UNION ALL
SELECT id_cliente, nome_cliente
FROM clientes_loja;
```

#### **Quando Usar UNION ALL?**
- Quando você precisa garantir que todas as linhas sejam retornadas, incluindo duplicatas.
- Para melhorar o desempenho em consultas grandes, já que não há verificação de duplicatas.

---

### **Exemplo com Colunas Diferentes**

Se as tabelas têm nomes de colunas diferentes, use aliases para padronizá-las antes de combinar:

```sql
SELECT id_cliente, nome_cliente
FROM clientes_online
UNION
SELECT id_cliente AS id_cliente, nome_cliente AS nome_cliente
FROM clientes_loja;
```

---

### **UNION com ORDER BY**

Você pode ordenar o conjunto final de resultados após combinar as consultas:

```sql
SELECT id_cliente, nome_cliente
FROM clientes_online
UNION
SELECT id_cliente, nome_cliente
FROM clientes_loja
ORDER BY nome_cliente;
```

---

### **Dicas para Usar UNION**

1. **Evite Duplicatas Indesejadas:**
   Se não quiser excluir duplicatas, use `UNION ALL`.

2. **Cheque a Compatibilidade de Tipos:**
   Certifique-se de que as colunas combinadas têm tipos de dados compatíveis.

3. **Cuide do Desempenho:**
   Em grandes conjuntos de dados, o uso de `UNION` pode ser mais lento devido à remoção de duplicatas. Use índices para otimizar.


O operador UNION combina os resultados de duas ou mais queries em um único result set, retornando todas as linhas pertencentes a todas as queries envolvidas na execução. Para utilizar o UNION, o número e a ordem das colunas precisam ser idênticos em todas as queries e os data types precisam ser compatíveis.

O operador UNION, por default, executa o equivalente a um SELECT DISTINCT no result set final. Em outras palavras, ele combina o resultado de execução das duas queries e então executa um SELECT DISTINCT a fim de eliminar as linhas duplicadas. Este processo é executado mesmo que não hajam registros duplicados.


# DELETE
Para deletar uma ou mais linhas em uma tabela no SQL, usamos o comando **`DELETE`**. Esse comando remove registros de uma tabela com base em condições especificadas. Se não houver uma condição, todas as linhas serão deletadas.

---

### **Sintaxe Básica**

1. **Deletar Linhas Específicas:**
   ```sql
   DELETE FROM nome_da_tabela
   WHERE condicao;
   ```

2. **Deletar Todas as Linhas (com cuidado):**
   ```sql
   DELETE FROM nome_da_tabela;
   ```

---

### **Exemplo Prático**

#### **Tabela: `clientes`**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Deletar uma Linha Específica**

Se você quiser deletar o cliente com `id_cliente = 2`:

```sql
DELETE FROM clientes
WHERE id_cliente = 2;
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Deletar Múltiplas Linhas com uma Condição**

Se você quiser deletar todos os clientes cujo nome comece com "A":

```sql
DELETE FROM clientes
WHERE nome_cliente LIKE 'A%';
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 3          | Beatriz      | beatriz@email.com |

---

#### **Deletar Todas as Linhas**

Para remover todas as linhas da tabela, sem excluir a estrutura da tabela:

```sql
DELETE FROM clientes;
```

**Resultado:** A tabela ficará vazia, mas ainda existirá.

---

### **Usando `DELETE` com `JOIN`**

Se você precisar deletar linhas com base em uma relação com outra tabela, pode usar um `JOIN` (em sistemas que suportam `DELETE` com `JOIN`, como MySQL).

#### **Exemplo com `DELETE` e `JOIN`**

Se você tiver duas tabelas, `pedidos` e `clientes`, e quiser deletar todos os clientes que não possuem pedidos:

```sql
DELETE c
FROM clientes c
LEFT JOIN pedidos p ON c.id_cliente = p.id_cliente
WHERE p.id_cliente IS NULL;
```

---

### **Cuidado com o `DELETE`**

1. **Use `WHERE` Sempre que Possível:**
   Se você esquecer o `WHERE`, todos os registros da tabela serão deletados.

2. **Teste a Condição Primeiro:**
   Use um comando **`SELECT`** para verificar as linhas que serão deletadas antes de executar o `DELETE`:

   ```sql
   SELECT * FROM clientes
   WHERE nome_cliente LIKE 'A%';
   ```

3. **Preferência por `TRUNCATE` para Deletar Todas as Linhas:**
   Se o objetivo for limpar uma tabela inteira, use `TRUNCATE` em vez de `DELETE`:

   ```sql
   TRUNCATE TABLE clientes;
   ```

   O `TRUNCATE` é mais rápido e não gera registros no log de transações (em alguns bancos de dados).

---

# Funções do SQL

No contexto de SQL, **funções** são operações que podem ser aplicadas aos dados dentro das consultas para realizar cálculos, manipulação de strings, manipulação de datas, agregações, entre outros. As funções no SQL podem ser divididas em diferentes tipos, como **agregadas**, **de manipulação de string**, **de data e hora**, **matemáticas**, entre outras.

### **1. Funções de Agregação**

Essas funções são usadas para realizar cálculos sobre um conjunto de valores e retornar um único valor.

- **`COUNT()`**: Conta o número de linhas ou registros.
  ```sql
  SELECT COUNT(*) FROM clientes;
  ```

- **`SUM()`**: Soma os valores de uma coluna.
  ```sql
  SELECT SUM(preco) FROM produtos;
  ```

- **`AVG()`**: Calcula a média dos valores de uma coluna.
  ```sql
  SELECT AVG(preco) FROM produtos;
  ```

- **`MIN()`**: Retorna o menor valor de uma coluna.
  ```sql
  SELECT MIN(preco) FROM produtos;
  ```

- **`MAX()`**: Retorna o maior valor de uma coluna.
  ```sql
  SELECT MAX(preco) FROM produtos;
  ```

### **2. Funções de Manipulação de String**

Essas funções são usadas para manipular textos ou dados de tipo string.

- **`LENGTH()`**: Retorna o comprimento de uma string.
  ```sql
  SELECT LENGTH(nome_cliente) FROM clientes;
  ```

- **`CONCAT()`**: Concatena (junta) duas ou mais strings.
  ```sql
  SELECT CONCAT(nome_cliente, ' ', sobrenome_cliente) AS nome_completo FROM clientes;
  ```

- **`UPPER()`**: Converte a string para letras maiúsculas.
  ```sql
  SELECT UPPER(nome_cliente) FROM clientes;
  ```

- **`LOWER()`**: Converte a string para letras minúsculas.
  ```sql
  SELECT LOWER(nome_cliente) FROM clientes;
  ```

- **`SUBSTRING()`**: Extrai uma parte da string.
  ```sql
  SELECT SUBSTRING(nome_cliente, 1, 3) FROM clientes;
  ```

- **`TRIM()`**: Remove espaços em branco no início e no final da string.
  ```sql
  SELECT TRIM(nome_cliente) FROM clientes;
  ```

### **3. Funções de Manipulação de Data e Hora**

Essas funções são usadas para trabalhar com datas e horas.

- **`NOW()`**: Retorna a data e hora atuais.
  ```sql
  SELECT NOW();
  ```

- **`CURDATE()`**: Retorna a data atual (sem a hora).
  ```sql
  SELECT CURDATE();
  ```

- **`DATE()`**: Extrai apenas a data de um valor `DATETIME`.
  ```sql
  SELECT DATE(data_compra) FROM compras;
  ```

- **`YEAR()`, `MONTH()`, `DAY()`**: Extrai o ano, mês ou dia de uma data.
  ```sql
  SELECT YEAR(data_nascimento) FROM clientes;
  ```

- **`DATEDIFF()`**: Retorna a diferença entre duas datas.
  ```sql
  SELECT DATEDIFF(CURDATE(), data_nascimento) FROM clientes;
  ```

### **4. Funções Matemáticas**

Essas funções são usadas para realizar operações matemáticas nos dados.

- **`ABS()`**: Retorna o valor absoluto de um número.
  ```sql
  SELECT ABS(-15) AS valor_absoluto;
  ```

- **`ROUND()`**: Arredonda um número para um número específico de casas decimais.
  ```sql
  SELECT ROUND(preco, 2) FROM produtos;
  ```

- **`CEIL()`**: Retorna o menor número inteiro maior ou igual ao valor.
  ```sql
  SELECT CEIL(preco) FROM produtos;
  ```

- **`FLOOR()`**: Retorna o maior número inteiro menor ou igual ao valor.
  ```sql
  SELECT FLOOR(preco) FROM produtos;
  ```

### **5. Funções de Condição (IF e CASE)**

- **`IF()`**: Avalia uma condição e retorna um valor baseado no resultado.
  ```sql
  SELECT nome_cliente, IF(idade >= 18, 'Adulto', 'Menor de idade') AS classificacao FROM clientes;
  ```

- **`CASE`**: Executa um teste condicional e retorna valores baseados em condições específicas.
  ```sql
  SELECT nome_cliente, 
         CASE
            WHEN idade >= 18 THEN 'Adulto'
            ELSE 'Menor de idade'
         END AS classificacao
  FROM clientes;
  ```

### **6. Funções de Conversão de Tipo**

Essas funções convertem tipos de dados de uma coluna ou valor.

- **`CAST()`**: Converte um tipo de dado para outro.
  ```sql
  SELECT CAST(preco AS DECIMAL(10,2)) FROM produtos;
  ```

- **`CONVERT()`**: Similar ao `CAST()`, mas usa sintaxe diferente.
  ```sql
  SELECT CONVERT(preco, DECIMAL(10,2)) FROM produtos;
  ```

---

### **Exemplo Completo**

Vamos ver um exemplo combinando algumas dessas funções:

```sql
SELECT nome_cliente, 
       UPPER(nome_cliente) AS nome_maiusculo,
       CONCAT(nome_cliente, ' - ', email) AS nome_email,
       YEAR(data_nascimento) AS ano_nascimento,
       DATEDIFF(CURDATE(), data_nascimento) AS idade_dias
FROM clientes;
```

**Resultado Esperado:**

| nome_cliente | nome_maiusculo | nome_email                  | ano_nascimento | idade_dias |
|--------------|----------------|-----------------------------|----------------|------------|
| Ana          | ANA            | Ana - ana@email.com         | 1985           | 14000      |
| Carlos       | CARLOS         | Carlos - carlos@email.com   | 1992           | 12000      |
| Beatriz      | BEATRIZ        | Beatriz - beatriz@email.com | 1990           | 13000      |

---

https://www.w3schools.com/sql/sql_ref_mysql.asp

# HAVING

O comando **`HAVING`** no SQL é usado para filtrar resultados agregados, como aqueles gerados por funções de agregação (`SUM`, `COUNT`, `AVG`, etc.), após a aplicação do **`GROUP BY`**. Ele atua de forma semelhante ao **`WHERE`**, mas enquanto o `WHERE` é usado para filtrar linhas antes da agregação, o `HAVING` é usado para filtrar grupos após a agregação.

---

### **Sintaxe Básica**

```sql
SELECT coluna1, função_agregada(coluna2)
FROM tabela
GROUP BY coluna1
HAVING condição;
```

---

### **Diferença entre `WHERE` e `HAVING`**

| **WHERE**                           | **HAVING**                             |
|-------------------------------------|----------------------------------------|
| Filtra linhas antes da agregação.   | Filtra grupos ou resultados agregados. |
| Não pode usar funções de agregação. | Pode usar funções de agregação.        |

---

### **Exemplo 1: Filtrar Grupos**

**Tabela: vendas**

| produto   | categoria | quantidade | preco_total |
|-----------|-----------|------------|-------------|
| Camiseta  | Vestuário | 10         | 150         |
| Calça     | Vestuário | 5          | 200         |
| Sapato    | Calçados  | 8          | 400         |
| Chinelo   | Calçados  | 20         | 300         |

**Consulta: Total de vendas por categoria, mostrando apenas categorias com vendas acima de 500.**

```sql
SELECT categoria, SUM(preco_total) AS total_vendas
FROM vendas
GROUP BY categoria
HAVING SUM(preco_total) > 500;
```

**Resultado:**

| categoria | total_vendas |
|-----------|--------------|
| Calçados  | 700          |

---

### **Exemplo 2: Usar `WHERE` e `HAVING` Juntos**

Filtrar os dados de vendas para incluir apenas produtos com quantidade maior que 5 e, depois, exibir as categorias com total de vendas acima de 300.

```sql
SELECT categoria, SUM(preco_total) AS total_vendas
FROM vendas
WHERE quantidade > 5
GROUP BY categoria
HAVING SUM(preco_total) > 300;
```

**Resultado:**

| categoria | total_vendas |
|-----------|--------------|
| Calçados  | 700          |

---

### **Exemplo 3: Combinação com Funções de Agregação**

**Tabela: funcionários**

| departamento | funcionario | salario |
|--------------|-------------|---------|
| TI           | Ana         | 5000    |
| TI           | João        | 6000    |
| RH           | Maria       | 4000    |
| RH           | Pedro       | 3000    |
| Vendas       | Carla       | 7000    |

**Consulta: Departamentos com média salarial acima de 4500.**

```sql
SELECT departamento, AVG(salario) AS media_salarial
FROM funcionarios
GROUP BY departamento
HAVING AVG(salario) > 4500;
```

**Resultado:**

| departamento | media_salarial |
|--------------|----------------|
| TI           | 5500           |
| Vendas       | 7000           |

---

### **Conclusão**

- Use `HAVING` para aplicar condições em dados agregados, como o total de vendas ou média salarial.
- Combine `WHERE` e `HAVING` para refinar consultas, filtrando linhas antes e grupos após a agregação.


# DROP e REPLACE

### **DROP e REPLACE em SQL**

Esses comandos são utilizados para manipular objetos no banco de dados, como tabelas, views, índices e outros. Vamos entender suas diferenças e usos:

---

### **1. DROP**

O comando **`DROP`** é usado para **remover** um objeto permanentemente do banco de dados. Uma vez que o objeto é removido, não pode ser recuperado (a menos que você tenha backups).

#### **Sintaxe:**

```sql
DROP objeto_tipo objeto_nome;
```

#### **Exemplos:**

- **Excluir uma tabela:**

```sql
DROP TABLE nome_da_tabela;
```

- **Excluir uma view:**

```sql
DROP VIEW nome_da_view;
```

- **Excluir um banco de dados (use com cuidado):**

```sql
DROP DATABASE nome_do_banco;
```

---

### **2. REPLACE**

O comando **`REPLACE`** não exclui diretamente, mas substitui objetos existentes, como tabelas ou dados. Ele é comumente usado com instruções como **`CREATE OR REPLACE`**, permitindo recriar ou atualizar algo sem precisar excluí-lo manualmente.

#### **Sintaxe com Views:**

```sql
CREATE OR REPLACE VIEW nome_da_view AS
SELECT colunas
FROM tabela
WHERE condição;
```

#### **Exemplo:**

Imagine que você tem uma view existente chamada `vendas_2023`. Para atualizar essa view com uma nova consulta:

```sql
CREATE OR REPLACE VIEW vendas_2023 AS
SELECT cliente, total_venda
FROM vendas
WHERE YEAR(data_venda) = 2023;
```

Esse comando irá:

1. Substituir a view `vendas_2023` com a nova definição, se ela já existir.
2. Criar a view `vendas_2023` caso ela não exista.

#### **Com Dados:**

O comando **`REPLACE INTO`** funciona de forma semelhante ao **`INSERT`**, mas atualiza registros duplicados.

```sql
REPLACE INTO tabela (coluna1, coluna2)
VALUES (valor1, valor2);
```

Isso irá:

1. Inserir os valores na tabela.
2. Substituir registros existentes se houver conflito em uma chave primária ou chave única.

---

### **Diferença entre DROP e REPLACE**

| **Aspecto**        | **DROP**                                      | **REPLACE**                                   |
|---------------------|-----------------------------------------------|-----------------------------------------------|
| **Uso**            | Remove permanentemente um objeto.             | Substitui ou recria um objeto.                |
| **Impacto**        | Exclui e não permite recuperação imediata.    | Atualiza sem a necessidade de exclusão prévia.|
| **Aplicação**      | Tabelas, views, bancos de dados, índices etc. | Views, dados, ou objetos que podem ser recriados. |

---

### **Cuidados**

1. **Com DROP:** Use apenas quando tiver certeza, pois a exclusão é irreversível.
2. **Com REPLACE:** Certifique-se de que as novas definições ou valores estão corretos para evitar perda ou sobrescrição de dados importantes.


# Manipulando linhas da tabela uma, ou varias linhas de uma tabela 

Para adicionar uma linha em uma tabela no SQL, usamos o comando **`INSERT INTO`**. Esse comando insere novos dados em uma tabela existente. Você pode especificar os valores para todas ou apenas algumas colunas, dependendo do contexto.

---

### **Sintaxe Básica**

1. **Inserir em Todas as Colunas:**

   ```sql
   INSERT INTO nome_da_tabela
   VALUES (valor1, valor2, ...);
   ```

2. **Inserir em Colunas Específicas:**

   ```sql
   INSERT INTO nome_da_tabela (coluna1, coluna2, ...)
   VALUES (valor1, valor2, ...);
   ```

---

### **Exemplo Prático**

#### **Tabela: `clientes`**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |

#### **Adicionar uma Linha em Todas as Colunas**

Se você tiver uma tabela com as colunas `id_cliente`, `nome_cliente` e `email`:

```sql
INSERT INTO clientes
VALUES (3, 'Beatriz', 'beatriz@email.com');
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Adicionar uma Linha em Colunas Específicas**

Se você quiser adicionar uma nova linha, mas fornecer valores apenas para `nome_cliente` e `email`:

```sql
INSERT INTO clientes (nome_cliente, email)
VALUES ('Daniel', 'daniel@email.com');
```

Se a tabela tiver uma coluna com valores padrão ou auto-incremento (como `id_cliente`), ela será preenchida automaticamente.

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |
| 4          | Daniel       | daniel@email.com  |

---

### **Adicionar Várias Linhas**

Você pode adicionar várias linhas em uma única consulta:

```sql
INSERT INTO clientes (nome_cliente, email)
VALUES 
  ('Eduarda', 'eduarda@email.com'),
  ('Fernando', 'fernando@email.com');
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |
| 4          | Daniel       | daniel@email.com  |
| 5          | Eduarda      | eduarda@email.com |
| 6          | Fernando     | fernando@email.com |

---

### **Com Características Adicionais**

1. **Inserir Valores Calculados:**
   Você pode usar expressões, funções ou cálculos ao inserir:

   ```sql
   INSERT INTO clientes (nome_cliente, email)
   VALUES ('Gustavo', CONCAT('gustavo', '@email.com'));
   ```

2. **Inserir Apenas Valores Default:**
   Se quiser criar uma linha com valores padrão, use:

   ```sql
   INSERT INTO clientes DEFAULT VALUES;
   ```

   Isso funciona apenas se a tabela tiver valores padrão definidos.

---

No SQL, não é possível inserir diretamente em múltiplas tabelas com um único comando `INSERT INTO`. No entanto, você pode alcançar esse objetivo usando transações ou criando instruções separadas de `INSERT INTO` para cada tabela. Aqui estão algumas abordagens comuns:

---

### **Inserindo em Múltiplas Tabelas Separadamente**

Para inserir em duas ou mais tabelas, você precisa executar comandos separados:

```sql
INSERT INTO tabela1 (coluna1, coluna2) VALUES (valor1, valor2);
INSERT INTO tabela2 (coluna3, coluna4) VALUES (valor3, valor4);
```

---

### **Usando Transações para Garantir Consistência**

Se for necessário que as inserções sejam realizadas juntas (ou nenhuma delas), você pode usar transações. Isso é útil para manter a integridade dos dados em bancos de dados que suportam transações, como MySQL (com InnoDB), PostgreSQL, etc.

#### **Exemplo com Transação**

```sql
START TRANSACTION;

INSERT INTO tabela1 (coluna1, coluna2) VALUES (valor1, valor2);
INSERT INTO tabela2 (coluna3, coluna4) VALUES (valor3, valor4);

COMMIT;
```

Se algo der errado, você pode cancelar as alterações com `ROLLBACK`:

```sql
ROLLBACK;
```

---

### **Exemplo Prático**

#### **Tabelas**

1. **Tabela: `pedidos`**
   - `id_pedido` (PK)
   - `data`
   - `id_cliente`

2. **Tabela: `itens_pedido`**
   - `id_item` (PK)
   - `id_pedido` (FK)
   - `produto`
   - `quantidade`

#### **Inserindo Dados**

```sql
START TRANSACTION;

-- Inserindo um pedido
INSERT INTO pedidos (id_pedido, data, id_cliente)
VALUES (1, '2025-01-03', 101);

-- Inserindo itens do pedido
INSERT INTO itens_pedido (id_item, id_pedido, produto, quantidade)
VALUES 
    (1, 1, 'Produto A', 2),
    (2, 1, 'Produto B', 1);

COMMIT;
```

Se algum dos comandos falhar, você pode cancelar com `ROLLBACK`.

---

### **Inserindo Dados Usando Triggers**

Outra abordagem é configurar **triggers** (gatilhos) que realizam automaticamente uma inserção em outra tabela quando um evento ocorre (como uma inserção na tabela principal).

#### **Exemplo com Trigger**

Inserir um registro em `tabela_secundaria` automaticamente após uma inserção em `tabela_principal`.

1. Criar a tabela principal e secundária:

```sql
CREATE TABLE tabela_principal (
    id INT PRIMARY KEY,
    descricao VARCHAR(100)
);

CREATE TABLE tabela_secundaria (
    id INT PRIMARY KEY,
    id_tabela_principal INT,
    FOREIGN KEY (id_tabela_principal) REFERENCES tabela_principal(id)
);
```

2. Criar o trigger:

```sql
DELIMITER //

CREATE TRIGGER after_insert_tabela_principal
AFTER INSERT ON tabela_principal
FOR EACH ROW
BEGIN
    INSERT INTO tabela_secundaria (id, id_tabela_principal)
    VALUES (NEW.id, NEW.id);
END;
//

DELIMITER ;
```

Agora, ao inserir em `tabela_principal`, automaticamente será inserido um registro correspondente em `tabela_secundaria`.

---

# Tabelas
# Copiando uma tabela 

Copiar uma tabela no SQL pode ser feito de diferentes maneiras, dependendo do objetivo. Você pode copiar apenas a estrutura da tabela, copiar a estrutura com os dados ou criar uma nova tabela a partir de uma consulta.

---

### **Copiar Apenas a Estrutura da Tabela**

Se você quer copiar a estrutura (colunas e tipos de dados) de uma tabela sem os dados:

```sql
CREATE TABLE nova_tabela
LIKE tabela_original;
```

Ou em alguns bancos de dados:

```sql
CREATE TABLE nova_tabela AS
SELECT * FROM tabela_original
WHERE 1 = 0;
```

A condição `WHERE 1 = 0` garante que nenhuma linha seja copiada.

---

### **Copiar a Estrutura e os Dados**

Se você quer copiar tanto a estrutura quanto os dados:

```sql
CREATE TABLE nova_tabela AS
SELECT * FROM tabela_original;
```

Isso cria a nova tabela com todos os dados da tabela original.

---

### **Copiar Apenas Dados Específicos**

Para copiar apenas parte dos dados da tabela original, use uma condição no `SELECT`:

```sql
CREATE TABLE nova_tabela AS
SELECT *
FROM tabela_original
WHERE condicao;
```

**Exemplo:**
Copiar apenas os clientes cujo país seja "Brasil":

```sql
CREATE TABLE clientes_brasil AS
SELECT *
FROM clientes
WHERE pais = 'Brasil';
```

---

### **Inserir Dados Copiados em uma Tabela Existente**

Se você já tem uma tabela criada e deseja apenas copiar dados para ela:

```sql
INSERT INTO tabela_destino (coluna1, coluna2, coluna3)
SELECT coluna1, coluna2, coluna3
FROM tabela_origem;
```

**Exemplo:**
Copiar clientes para uma tabela existente chamada `clientes_vip` com base em uma condição:

```sql
INSERT INTO clientes_vip (id_cliente, nome_cliente, email)
SELECT id_cliente, nome_cliente, email
FROM clientes
WHERE compras_totais > 1000;
```

---

### **Copiar Tabela e Renomear Colunas (se necessário)**

Você pode copiar os dados e renomear colunas ou modificar a estrutura da tabela no processo:

```sql
CREATE TABLE nova_tabela AS
SELECT coluna1 AS nova_coluna1,
       coluna2 AS nova_coluna2
FROM tabela_original;
```

---

### **Exemplo Completo**

#### **Tabela Original: `produtos`**

| id_produto | nome_produto   | preco |
|------------|----------------|-------|
| 1          | Teclado        | 150.00|
| 2          | Mouse          | 75.00 |
| 3          | Monitor        | 800.00|

#### **Copiar Estrutura e Dados**

```sql
CREATE TABLE copia_produtos AS
SELECT * FROM produtos;
```

#### **Copiar Apenas Produtos com Preço Maior que 100**

```sql
CREATE TABLE produtos_premium AS
SELECT *
FROM produtos
WHERE preco > 100;
```

---

# Removendo uma tabela

Para remover uma tabela no SQL, utilizamos o comando **`DROP TABLE`**. Esse comando exclui completamente a tabela, incluindo seus dados e estrutura, de forma permanente.

---

### **Sintaxe Básica**
```sql
DROP TABLE nome_da_tabela;
```

### **Exemplo Prático**

#### **Tabela: `produtos`**

| id_produto | nome_produto   | preco |
|------------|----------------|-------|
| 1          | Teclado        | 150.00|
| 2          | Mouse          | 75.00 |
| 3          | Monitor        | 800.00|

#### **Remover a Tabela `produtos`**

```sql
DROP TABLE produtos;
```

**Resultado:** A tabela `produtos` será completamente removida do banco de dados.

---

### **Considerações Importantes**

1. **Ação Irreversível:**
   - Após usar `DROP TABLE`, a tabela e seus dados não podem ser recuperados, a menos que exista um backup.

2. **Remover Múltiplas Tabelas:**
   É possível deletar várias tabelas ao mesmo tempo separando os nomes por vírgula:
   ```sql
   DROP TABLE tabela1, tabela2, tabela3;
   ```

3. **Verificar Antes de Deletar:**
   Para garantir que você está deletando a tabela certa, pode usar o comando `SHOW TABLES` para listar todas as tabelas no banco de dados:
   ```sql
   SHOW TABLES;
   ```

4. **Restrições com Chaves Estrangeiras:**
   Se a tabela tiver dependências (chaves estrangeiras relacionadas a outras tabelas), o comando `DROP TABLE` pode gerar erros. Nesse caso, você deve desabilitar temporariamente a verificação de integridade referencial:
   ```sql
   SET FOREIGN_KEY_CHECKS = 0;
   DROP TABLE tabela_com_dependencias;
   SET FOREIGN_KEY_CHECKS = 1;
   ```

5. **Apagar Somente os Dados, Mas Não a Estrutura:**
   Caso você queira manter a estrutura da tabela, mas remover todos os dados, use o comando **`TRUNCATE`**:
   ```sql
   TRUNCATE TABLE nome_da_tabela;
   ```

---

# Atualizar um registro da tabela

Para atualizar um registro em uma tabela no SQL, usamos o comando **`UPDATE`**. Ele permite modificar valores específicos de uma ou mais colunas para os registros que atendem a uma condição definida.

---

### **Sintaxe Básica**
```sql
UPDATE nome_da_tabela
SET coluna1 = valor1, coluna2 = valor2, ...
WHERE condicao;
```

- **`nome_da_tabela`**: Nome da tabela onde a atualização será feita.
- **`SET`**: Especifica as colunas e os novos valores.
- **`WHERE`**: Define quais registros serão atualizados. **Se omitido, todos os registros da tabela serão alterados.**

---

### **Exemplo Prático**

#### **Tabela: `clientes`**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Atualizar um Registro Específico**

Modificar o e-mail do cliente com `id_cliente = 2`:

```sql
UPDATE clientes
SET email = 'carlos.novo@email.com'
WHERE id_cliente = 2;
```

**Resultado:**

| id_cliente | nome_cliente | email                 |
|------------|--------------|-----------------------|
| 1          | Ana          | ana@email.com         |
| 2          | Carlos       | carlos.novo@email.com |
| 3          | Beatriz      | beatriz@email.com     |

---

#### **Atualizar Múltiplas Colunas em um Registro**

Atualizar o nome e o e-mail do cliente com `id_cliente = 1`:

```sql
UPDATE clientes
SET nome_cliente = 'Ana Maria',
    email = 'ana.maria@email.com'
WHERE id_cliente = 1;
```

**Resultado:**

| id_cliente | nome_cliente | email                 |
|------------|--------------|-----------------------|
| 1          | Ana Maria    | ana.maria@email.com   |
| 2          | Carlos       | carlos.novo@email.com |
| 3          | Beatriz      | beatriz@email.com     |

---

#### **Atualizar Todos os Registros**

Se você quiser alterar o domínio de todos os e-mails para `novoemail.com`:

```sql
UPDATE clientes
SET email = REPLACE(email, 'email.com', 'novoemail.com');
```

**Resultado:**

| id_cliente | nome_cliente | email                     |
|------------|--------------|---------------------------|
| 1          | Ana Maria    | ana.maria@novoemail.com   |
| 2          | Carlos       | carlos.novo@novoemail.com |
| 3          | Beatriz      | beatriz@novoemail.com     |

---

### **Cuidados ao Usar `UPDATE`**

1. **Sempre Use `WHERE` Quando Possível:**
   Sem um `WHERE`, todos os registros da tabela serão atualizados.

   ```sql
   UPDATE clientes
   SET email = 'geral@empresa.com';
   ```
   **Resultado:** Todos os e-mails da tabela serão alterados para `geral@empresa.com`.

2. **Teste Antes:**
   Execute um `SELECT` para verificar quais registros serão afetados pela condição:
   ```sql
   SELECT * FROM clientes
   WHERE id_cliente = 2;
   ```

3. **Cuidado com Referências Cruzadas:**
   Ao atualizar valores usados como chaves estrangeiras, certifique-se de que não comprometerá a integridade dos dados.

---

# Deletando um registro da tabela

Para deletar um registro específico de uma tabela no SQL, usamos o comando **`DELETE`**. Este comando permite remover linhas com base em uma condição definida no **`WHERE`**. Caso a cláusula **`WHERE`** seja omitida, todos os registros da tabela serão excluídos.

---

### **Sintaxe Básica**
```sql
DELETE FROM nome_da_tabela
WHERE condicao;
```

- **`nome_da_tabela`**: Nome da tabela de onde o registro será removido.
- **`WHERE`**: Define a condição para excluir os registros. Sem esta cláusula, todos os registros serão excluídos.

---

### **Exemplo Prático**

#### **Tabela: `clientes`**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 2          | Carlos       | carlos@email.com  |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Deletar um Registro Específico**

Remover o cliente com `id_cliente = 2`:

```sql
DELETE FROM clientes
WHERE id_cliente = 2;
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |
| 3          | Beatriz      | beatriz@email.com |

---

#### **Deletar Vários Registros**

Remover todos os clientes cujo nome começa com "B":

```sql
DELETE FROM clientes
WHERE nome_cliente LIKE 'B%';
```

**Resultado:**

| id_cliente | nome_cliente | email             |
|------------|--------------|-------------------|
| 1          | Ana          | ana@email.com     |

---

#### **Deletar Todos os Registros (Tabela Vazia)**

Para apagar todos os registros da tabela, **mas manter sua estrutura**:

```sql
DELETE FROM clientes;
```

**Resultado:** A tabela `clientes` estará vazia, mas suas colunas continuarão existindo.

---

### **Cuidados ao Usar `DELETE`**

1. **Cuidado com o `WHERE`:**
   - Certifique-se de incluir uma condição adequada para evitar exclusões indesejadas.
   - O comando abaixo exclui **todas as linhas da tabela**:
     ```sql
     DELETE FROM clientes;
     ```

2. **Teste com um `SELECT`:**
   Antes de executar o comando `DELETE`, use um `SELECT` para verificar quais registros serão afetados:
   ```sql
   SELECT * FROM clientes
   WHERE nome_cliente LIKE 'B%';
   ```

3. **Apagar Tudo e Liberar Espaço (Com `TRUNCATE`):**
   Se quiser remover todos os registros e liberar espaço alocado pela tabela, use:
   ```sql
   TRUNCATE TABLE clientes;
   ```

4. **Integridade Referencial:**
   Se houver dependências com outras tabelas, como chaves estrangeiras, a exclusão pode ser impedida ou causar inconsistências. Verifique essas relações antes de usar `DELETE`.

---

# Sub QUERRY

**Subquery** (ou subconsulta) é uma consulta SQL aninhada dentro de outra consulta. É usada para calcular valores ou fornecer dados que serão utilizados na consulta principal. Subqueries podem ser incluídas em comandos como `SELECT`, `INSERT`, `UPDATE`, e `DELETE`, e geralmente são delimitadas por parênteses.

---

### **Tipos de Subqueries**

1. **Subquery de Linha Única**: Retorna um único valor.
2. **Subquery de Múltiplas Linhas**: Retorna vários valores, geralmente usado com operadores como `IN`, `ANY`, ou `ALL`.
3. **Subquery Correlacionada**: Depende da consulta externa para ser executada.

---

### **Sintaxe Básica**

```sql
SELECT coluna
FROM tabela
WHERE coluna_comparada = (SELECT coluna FROM outra_tabela WHERE condição);
```

---

### **Exemplo 1: Subquery de Linha Única**

**Tabela: empregados**

| id  | nome   | salario |
|-----|--------|---------|
| 1   | João   | 4000    |
| 2   | Ana    | 5000    |
| 3   | Pedro  | 3000    |

**Consulta: Encontrar os empregados com salário maior que a média salarial.**

```sql
SELECT nome, salario
FROM empregados
WHERE salario > (SELECT AVG(salario) FROM empregados);
```

**Resultado:**

| nome | salario |
|------|---------|
| Ana  | 5000    |

---

### **Exemplo 2: Subquery de Múltiplas Linhas**

**Tabela: departamentos**

| id_departamento | nome_departamento |
|------------------|-------------------|
| 1                | TI                |
| 2                | RH                |

**Tabela: empregados**

| id  | nome   | salario | id_departamento |
|-----|--------|---------|-----------------|
| 1   | João   | 4000    | 1               |
| 2   | Ana    | 5000    | 2               |
| 3   | Pedro  | 3000    | 1               |

**Consulta: Encontrar os nomes dos empregados que trabalham no departamento de TI.**

```sql
SELECT nome
FROM empregados
WHERE id_departamento IN (
    SELECT id_departamento
    FROM departamentos
    WHERE nome_departamento = 'TI'
);
```

**Resultado:**

| nome   |
|--------|
| João   |
| Pedro  |

---

### **Exemplo 3: Subquery Correlacionada**

Uma subquery correlacionada utiliza dados da consulta externa.

**Tabela: vendas**

| id_venda | cliente | total_venda |
|----------|---------|-------------|
| 1        | João    | 500         |
| 2        | Ana     | 700         |
| 3        | Pedro   | 200         |

**Consulta: Encontrar as vendas cujo total seja maior que a média de vendas de todos os clientes.**

```sql
SELECT id_venda, cliente, total_venda
FROM vendas AS v1
WHERE total_venda > (
    SELECT AVG(total_venda)
    FROM vendas AS v2
    WHERE v1.id_venda != v2.id_venda
);
```

---

### **Subqueries em Diferentes Contextos**

1. **Dentro do `SELECT`**:
   ```sql
   SELECT nome, (SELECT AVG(salario) FROM empregados) AS media_salario
   FROM empregados;
   ```

2. **Em um `INSERT`**:
   ```sql
   INSERT INTO nova_tabela (coluna1)
   SELECT coluna1
   FROM antiga_tabela
   WHERE condição;
   ```

3. **Com `UPDATE`**:
   ```sql
   UPDATE empregados
   SET salario = salario * 1.1
   WHERE id IN (
       SELECT id
       FROM empregados
       WHERE salario < 4000
   );
   ```

4. **Com `DELETE`**:
   ```sql
   DELETE FROM empregados
   WHERE id_departamento IN (
       SELECT id_departamento
       FROM departamentos
       WHERE nome_departamento = 'RH'
   );
   ```

---

### **Vantagens**

- Reutilização de consultas para melhorar a legibilidade e organização.
- Redução da necessidade de várias instruções separadas.

### **Limitações**

- Podem ter impacto no desempenho dependendo da complexidade e do tamanho dos dados.
- Para consultas complexas, pode ser melhor utilizar `JOIN` em vez de subqueries.

# Views

**Views** (ou **visões**) são consultas SQL salvas no banco de dados como objetos reutilizáveis. Uma **view** é como uma tabela virtual que armazena o resultado de uma consulta SQL. As views não armazenam dados fisicamente; elas dependem das tabelas subjacentes para exibir informações.

---

### **Vantagens das Views**

1. **Simplificação de Consultas**: Permite reutilizar consultas complexas com facilidade.
2. **Segurança**: Restringe o acesso a colunas ou linhas específicas sem expor toda a tabela.
3. **Manutenção**: Reduz a redundância de consultas no código.
4. **Atualizações em Tempo Real**: Reflete sempre os dados atualizados das tabelas subjacentes.

---

### **Criar uma View**

A instrução **`CREATE VIEW`** é usada para criar uma view.

#### **Sintaxe:**

```sql
CREATE VIEW nome_da_view AS
SELECT colunas
FROM tabela
WHERE condição;
```

---

### **Exemplo Básico**

**Tabela: vendas**

| id_venda | cliente | total_venda | data_venda |
|----------|---------|-------------|------------|
| 1        | João    | 500         | 2024-01-01 |
| 2        | Ana     | 700         | 2024-02-01 |
| 3        | Pedro   | 200         | 2024-03-01 |

**Criar uma View para mostrar apenas vendas acima de 400:**

```sql
CREATE VIEW vendas_acima_400 AS
SELECT cliente, total_venda
FROM vendas
WHERE total_venda > 400;
```

**Consulta na View:**

```sql
SELECT * FROM vendas_acima_400;
```

**Resultado:**

| cliente | total_venda |
|---------|-------------|
| João    | 500         |
| Ana     | 700         |

---

### **Atualizando Dados Através de Views**

Nem todas as views são atualizáveis. Uma view pode ser atualizável se atender a alguns critérios, como:

- Basear-se em uma única tabela.
- Não conter agregações (`SUM`, `AVG`, etc.).
- Não incluir cláusulas como `DISTINCT`, `GROUP BY`, ou `HAVING`.

#### **Exemplo de View Atualizável:**

```sql
CREATE VIEW view_atualizavel AS
SELECT id_venda, total_venda
FROM vendas
WHERE cliente = 'João';
```

Atualizar dados na tabela subjacente através da view:

```sql
UPDATE view_atualizavel
SET total_venda = 600
WHERE id_venda = 1;
```

---

### **Modificando uma View**

Para modificar uma view existente, use o comando **`CREATE OR REPLACE VIEW`**.

#### **Sintaxe:**

```sql
CREATE OR REPLACE VIEW nome_da_view AS
SELECT nova_consulta;
```

---

### **Excluindo uma View**

Para excluir uma view, use o comando **`DROP VIEW`**.

#### **Sintaxe:**

```sql
DROP VIEW nome_da_view;
```

---

### **Views e Funções de Agregação**

Você pode usar funções de agregação em views para criar relatórios. Por exemplo:

```sql
CREATE VIEW resumo_vendas AS
SELECT cliente, SUM(total_venda) AS total_vendas
FROM vendas
GROUP BY cliente;
```

**Consulta:**

```sql
SELECT * FROM resumo_vendas;
```

---

### **Exemplo com Múltiplas Tabelas**

**Tabela: clientes**

| id_cliente | nome   |
|------------|--------|
| 1          | João   |
| 2          | Ana    |
| 3          | Pedro  |

**Tabela: pedidos**

| id_pedido | id_cliente | valor_total |
|-----------|------------|-------------|
| 1         | 1          | 500         |
| 2         | 2          | 700         |
| 3         | 3          | 200         |

**Criar uma View para exibir informações completas:**

```sql
CREATE VIEW detalhes_pedidos AS
SELECT c.nome AS cliente, p.valor_total
FROM clientes c
JOIN pedidos p ON c.id_cliente = p.id_cliente;
```

**Consulta:**

```sql
SELECT * FROM detalhes_pedidos;
```

**Resultado:**

| cliente | valor_total |
|---------|-------------|
| João    | 500         |
| Ana     | 700         |
| Pedro   | 200         |

---

### **Quando Usar Views**

- Para encapsular consultas complexas.
- Para melhorar a segurança, limitando o acesso direto às tabelas.
- Para criar relatórios ou visualizações que são frequentemente usadas.
- Para simplificar a integração com sistemas externos.

# Segurança

# Criando um usuario

No SQL, a criação de usuários pode ser feita utilizando o comando **`CREATE USER`**. Dependendo do sistema de gerenciamento de banco de dados (DBMS), a sintaxe e opções podem variar. Aqui está um guia para criar **um ou múltiplos usuários**.

---

### **1. Criando um único usuário**

#### **Sintaxe geral:**

```sql
CREATE USER 'nome_usuario'@'host' IDENTIFIED BY 'senha';
```

- **`nome_usuario`**: Nome do usuário que será criado.
- **`host`**: Onde o usuário pode se conectar (use `%` para permitir acesso de qualquer host).
- **`senha`**: A senha para autenticação do usuário.

#### **Exemplo:**

Criar um usuário chamado `usuario1` que pode acessar o banco de qualquer host:

```sql
CREATE USER 'usuario1'@'%' IDENTIFIED BY 'senhaSegura123';
```

Criar um usuário chamado `usuario_local` que pode acessar o banco somente do servidor local:

```sql
CREATE USER 'usuario_local'@'localhost' IDENTIFIED BY 'senhaLocal456';
```

---

### **2. Criando múltiplos usuários**

Você pode executar múltiplos comandos **`CREATE USER`** de forma sequencial para criar vários usuários:

```sql
CREATE USER 'usuario2'@'%' IDENTIFIED BY 'senhaUsuario2';
CREATE USER 'usuario3'@'localhost' IDENTIFIED BY 'senhaUsuario3';
CREATE USER 'usuario4'@'192.168.1.100' IDENTIFIED BY 'senhaUsuario4';
```

Se o DBMS suportar blocos de script, você pode incluir tudo em um único bloco transacional.

---

### **3. Gerenciamento de permissões**

Após criar os usuários, é necessário conceder permissões para que eles possam acessar ou manipular os dados no banco de dados.

#### **Conceder permissões:**

```sql
GRANT ALL PRIVILEGES ON nome_banco.* TO 'nome_usuario'@'host';
```

- **`ALL PRIVILEGES`**: Concede todas as permissões.
- **`nome_banco.*`**: Especifica o banco de dados e todas as tabelas.

#### **Exemplo:**

Permitir que o `usuario1` tenha acesso total ao banco `meu_banco`:

```sql
GRANT ALL PRIVILEGES ON meu_banco.* TO 'usuario1'@'%';
```

Permitir apenas leitura ao `usuario2`:

```sql
GRANT SELECT ON meu_banco.* TO 'usuario2'@'%';
```

---

### **4. Alterando um usuário existente**

Você pode modificar informações de um usuário já criado, como senha ou host:

#### **Alterar senha:**

```sql
ALTER USER 'usuario1'@'%' IDENTIFIED BY 'novaSenha123';
```

#### **Alterar host:**

```sql
RENAME USER 'usuario1'@'%' TO 'usuario1'@'localhost';
```

---

### **5. Removendo usuários**

Caso precise excluir um usuário:

```sql
DROP USER 'nome_usuario'@'host';
```

#### **Exemplo:**

Excluir o usuário `usuario1`:

```sql
DROP USER 'usuario1'@'%';
```

---

### **Notas importantes:**

1. **Segurança:** Sempre use senhas fortes e evite deixar permissões excessivas para usuários.
2. **Boa prática:** Limite o host (`localhost` ou IP específico) para evitar acessos não autorizados.
3. **Compatibilidade:** Certifique-se de que os comandos usados são suportados pelo seu DBMS (MySQL, PostgreSQL, etc.).


# Removendo um usuário

Remover usuários em SQL é feito usando o comando **`DROP USER`**. Este comando exclui um ou mais usuários do banco de dados. Após a remoção, os usuários não poderão mais acessar o banco de dados. Aqui está como remover usuários:

---

### **1. Sintaxe Geral**

```sql
DROP USER 'nome_usuario'@'host';
```

- **`nome_usuario`**: O nome do usuário que deseja remover.
- **`host`**: O host associado ao usuário (exemplo: `%`, `localhost`, ou um IP específico).

---

### **2. Remover um único usuário**

#### **Exemplo:**
Excluir o usuário chamado `usuario1` que pode acessar de qualquer lugar:

```sql
DROP USER 'usuario1'@'%';
```

Excluir o usuário chamado `usuario_local` que só pode acessar do servidor local:

```sql
DROP USER 'usuario_local'@'localhost';
```

---

### **3. Remover múltiplos usuários**

Você pode listar vários usuários no mesmo comando:

```sql
DROP USER 'usuario2'@'%', 'usuario3'@'localhost', 'usuario4'@'192.168.1.100';
```

---

### **4. Considerações importantes**

1. **Revogue permissões antes de excluir** (opcional): Embora o `DROP USER` já remova o usuário e suas permissões, pode ser útil revogar permissões explicitamente antes de excluí-lo, para controle:

   ```sql
   REVOKE ALL PRIVILEGES, GRANT OPTION FROM 'usuario1'@'%';
   ```

2. **Erro ao excluir usuários inexistentes**: Se o usuário que você está tentando remover não existir, você receberá um erro. Para evitar isso, use:

   ```sql
   DROP USER IF EXISTS 'nome_usuario'@'host';
   ```

   Exemplo:

   ```sql
   DROP USER IF EXISTS 'usuario_inexistente'@'%';
   ```

3. **Impacto na segurança e no acesso**: Certifique-se de que o usuário não é necessário para nenhuma aplicação ou serviço antes de removê-lo.

---

### **5. Verificando usuários existentes**

Para listar todos os usuários existentes (em sistemas como MySQL):

```sql
SELECT User, Host FROM mysql.user;
```

---

### **6. Removendo usuários em outros sistemas DBMS**

- **PostgreSQL:** Use o comando `DROP ROLE` para remover usuários, pois PostgreSQL trata usuários como "roles".
  
  ```sql
  DROP ROLE nome_usuario;
  ```

- **SQL Server:** Use o comando `DROP LOGIN` para usuários do servidor e `DROP USER` para usuários do banco de dados.

  ```sql
  DROP LOGIN nome_usuario;
  ```

  ```sql
  DROP USER nome_usuario;
  ```

---

# Recuperando a senha de um ou varios usuarios

No contexto de bancos de dados, **não é possível recuperar uma senha**, apenas redefini-la. Isso ocorre porque os sistemas de gerenciamento de banco de dados (DBMS) armazenam as senhas de forma criptografada ou com hash, o que impossibilita a recuperação da senha original. 

### **Por que senhas não podem ser recuperadas?**
1. **Hashing das senhas:** A maioria dos sistemas armazena as senhas como hashes (funções unidirecionais que não podem ser revertidas para revelar a senha original). Mesmo o administrador do banco de dados não consegue "ver" a senha original.
2. **Segurança:** O design de armazenar apenas o hash da senha é uma medida para proteger os dados, mesmo que o banco de dados seja comprometido.

---

### **O que pode ser feito em vez disso?**
#### **1. Redefinir a senha**
É o procedimento padrão para recuperar o acesso de um usuário. O administrador pode redefinir a senha para uma nova, usando comandos como:
- **MySQL/MariaDB:**
  ```sql
  ALTER USER 'usuario'@'host' IDENTIFIED BY 'nova_senha';
  ```
- **PostgreSQL:**
  ```sql
  ALTER ROLE usuario WITH PASSWORD 'nova_senha';
  ```
- **SQL Server:**
  ```sql
  ALTER LOGIN usuario WITH PASSWORD = 'nova_senha';
  ```
- **Oracle:**
  ```sql
  ALTER USER usuario IDENTIFIED BY 'nova_senha';
  ```

#### **2. Criar uma nova senha temporária**
Se o usuário perdeu o acesso, uma senha temporária pode ser gerada, e o usuário pode redefinir para uma nova após o próximo login.

#### **3. Avisar ao usuário**
Comunique ao usuário que uma redefinição foi feita, garantindo que ele saiba do processo e que pode redefinir novamente, se necessário.

---

### **Cenários específicos de recuperação**
- Em sistemas mais avançados (como aplicações com autenticação externa via email ou sistemas de recuperação de senha), é possível implementar uma lógica de redefinição usando tokens de recuperação ou links seguros.
- **Nunca salve senhas em texto claro.** Se seu sistema faz isso, deve ser corrigido urgentemente, pois representa um grande risco de segurança.

Se precisar de ajuda para implementar segurança de senha no banco ou sistema, é só perguntar! 😊

Sim, a recuperação ou redefinição de senha de um usuário geralmente é feita individualmente, por motivos de segurança e controle. O processo depende do sistema de gerenciamento de banco de dados (DBMS) que você está utilizando. Aqui está uma visão geral de como redefinir a senha de um usuário em alguns DBMSs:

---

### **1. Em MySQL/MariaDB**

#### **Redefinindo a senha de um único usuário**

A senha de um usuário pode ser redefinida com o comando **`ALTER USER`**:

```sql
ALTER USER 'nome_usuario'@'host' IDENTIFIED BY 'nova_senha';
```

**Exemplo**:
```sql
ALTER USER 'usuario1'@'localhost' IDENTIFIED BY 'SenhaNova123';
```

#### **Notas:**
- O comando redefine a senha para o usuário especificado e não afeta outros usuários.
- Você precisa de permissões administrativas, como a do usuário `root`, para executar esse comando.

#### **Alternativa (em versões mais antigas do MySQL):**
Se o comando `ALTER USER` não for suportado, você pode usar:

```sql
SET PASSWORD FOR 'nome_usuario'@'host' = PASSWORD('nova_senha');
```

---

### **2. Em PostgreSQL**

No PostgreSQL, a redefinição de senha é feita com o comando **`ALTER ROLE`**:

```sql
ALTER ROLE nome_usuario WITH PASSWORD 'nova_senha';
```

**Exemplo**:
```sql
ALTER ROLE usuario1 WITH PASSWORD 'SenhaNova456';
```

---

### **3. Em SQL Server**

No SQL Server, a redefinição da senha de um login pode ser feita com o comando **`ALTER LOGIN`**:

```sql
ALTER LOGIN nome_usuario WITH PASSWORD = 'nova_senha';
```

**Exemplo**:
```sql
ALTER LOGIN usuario1 WITH PASSWORD = 'SenhaNova789';
```

Se o login estiver bloqueado, você pode desbloqueá-lo ao mesmo tempo:

```sql
ALTER LOGIN nome_usuario WITH PASSWORD = 'nova_senha' UNLOCK;
```

---

### **4. Em Oracle**

No Oracle, a redefinição de senha é feita com o comando **`ALTER USER`**:

```sql
ALTER USER nome_usuario IDENTIFIED BY nova_senha;
```

**Exemplo**:
```sql
ALTER USER usuario1 IDENTIFIED BY SenhaNova123;
```

---

### **5. Por que não redefinir para múltiplos usuários ao mesmo tempo?**

Redefinir a senha de múltiplos usuários em massa não é recomendado por razões de segurança e praticidade:

1. **Segurança:** Cada usuário deve ter uma senha única e segura para minimizar riscos de acesso não autorizado.
2. **Controle:** Redefinir senhas individualmente garante que alterações não sejam aplicadas acidentalmente a usuários errados.
3. **Logs:** A redefinição individual permite rastrear mudanças de senha no sistema de auditoria.

---

### **6. Boas práticas ao redefinir senhas**
- **Autenticação do usuário:** Certifique-se de que o usuário solicitou a mudança.
- **Senha forte:** Defina senhas que incluam letras, números e caracteres especiais.
- **Permissões adequadas:** Apenas administradores devem redefinir senhas.
- **Documentação:** Registre mudanças em logs de auditoria.

---

# Privilégios

Privilégios em sistemas de gerenciamento de banco de dados (DBMS) são permissões que controlam o que os usuários podem fazer em relação ao banco de dados, tabelas, colunas ou outros objetos. Eles garantem segurança e controle de acesso, evitando que usuários não autorizados realizem ações críticas ou acessem informações sensíveis.

---

### **Tipos de Privilégios**

#### **1. Privilégios no Nível do Banco de Dados**
- **CREATE**: Permite criar tabelas, esquemas ou outros objetos no banco.
- **DROP**: Permite excluir o banco de dados.
- **GRANT OPTION**: Permite conceder privilégios a outros usuários.
- **ALL PRIVILEGES**: Concede todos os privilégios ao usuário no banco de dados.

#### **2. Privilégios no Nível da Tabela**
- **SELECT**: Permite consultar dados da tabela.
- **INSERT**: Permite adicionar novas linhas na tabela.
- **UPDATE**: Permite modificar dados existentes na tabela.
- **DELETE**: Permite remover dados da tabela.
- **TRUNCATE**: Permite remover todas as linhas da tabela de uma só vez.
- **REFERENCES**: Permite criar chaves estrangeiras que referenciam a tabela.

#### **3. Privilégios no Nível de Coluna**
- Permite restringir ou conceder privilégios para operações específicas em colunas específicas de uma tabela.

#### **4. Privilégios no Nível de Procedimento/Função**
- **EXECUTE**: Permite executar funções ou procedimentos armazenados.

---

### **Comandos Relacionados a Privilégios**

#### **1. GRANT** (Conceder privilégios)
O comando `GRANT` é usado para conceder privilégios a um usuário ou grupo.

**Sintaxe Geral:**
```sql
GRANT privilegio1, privilegio2 ON objeto TO 'usuario'@'host';
```

**Exemplo 1: Conceder privilégios de leitura a um usuário:**
```sql
GRANT SELECT ON banco_dados.tabela TO 'usuario1'@'localhost';
```

**Exemplo 2: Conceder todos os privilégios:**
```sql
GRANT ALL PRIVILEGES ON banco_dados.* TO 'usuario1'@'localhost';
```

**Nota:**
- Para conceder privilégios globais, use `*.*` no lugar de `banco_dados.tabela`.

---

#### **2. REVOKE** (Revogar privilégios)
O comando `REVOKE` é usado para remover privilégios de um usuário.

**Sintaxe Geral:**
```sql
REVOKE privilegio1, privilegio2 ON objeto FROM 'usuario'@'host';
```

**Exemplo: Revogar o privilégio de atualização de uma tabela:**
```sql
REVOKE UPDATE ON banco_dados.tabela FROM 'usuario1'@'localhost';
```

---

#### **3. SHOW GRANTS** (Exibir privilégios de um usuário)
O comando `SHOW GRANTS` exibe os privilégios concedidos a um usuário.

**Sintaxe:**
```sql
SHOW GRANTS FOR 'usuario'@'host';
```

**Exemplo:**
```sql
SHOW GRANTS FOR 'usuario1'@'localhost';
```

---

#### **4. Privilégios Globais x Específicos**
- **Globais:** Concedidos no nível do servidor e afetam todos os bancos de dados e tabelas. Exemplo:
  ```sql
  GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost';
  ```
- **Específicos:** Aplicados a bancos de dados, tabelas ou colunas específicas.

---

### **Administração de Privilégios**

- **Superusuários (Root/Admin):** Têm todos os privilégios e podem conceder ou revogar permissões.
- **Privilégios Granulares:** Permitem limitar ações de um usuário a um subconjunto de tabelas ou colunas.

---

### **Exemplo Prático de Configuração de Privilégios**

1. **Criar um usuário com privilégios mínimos:**
   ```sql
   CREATE USER 'usuario_leitura'@'localhost' IDENTIFIED BY 'senha123';
   GRANT SELECT ON banco_dados.* TO 'usuario_leitura'@'localhost';
   ```

2. **Adicionar permissões adicionais:**
   ```sql
   GRANT INSERT, UPDATE ON banco_dados.tabela TO 'usuario_leitura'@'localhost';
   ```

3. **Revogar um privilégio:**
   ```sql
   REVOKE UPDATE ON banco_dados.tabela FROM 'usuario_leitura'@'localhost';
   ```

---

### **Boas Práticas**

- **Princípio do menor privilégio:** Conceda aos usuários apenas os privilégios necessários para realizar suas tarefas.
- **Auditoria regular:** Use `SHOW GRANTS` para verificar as permissões concedidas.
- **Evitar `GRANT ALL PRIVILEGES`:** Utilize privilégios granulares sempre que possível para aumentar a segurança.




# Removendo privilégios

Para remover privilégios de um usuário ou papel no banco de dados, usamos o comando `REVOKE`. Ele é o oposto do comando `GRANT` e revoga permissões específicas que foram anteriormente atribuídas.

---

### **Sintaxe do REVOKE**
```sql
REVOKE [privilégios] ON [objeto] FROM [usuário];
```

- **`privilégios`**: O(s) privilégio(s) a serem revogados (por exemplo, `SELECT`, `INSERT`, `ALL PRIVILEGES`).
- **`objeto`**: O banco de dados, tabela ou coluna do qual os privilégios serão revogados.
- **`usuário`**: O nome do usuário ou papel do qual os privilégios serão removidos.

---

### **Exemplos de Uso**

#### **Revogar privilégios específicos de um usuário**
Se um usuário tem acesso para fazer consultas (`SELECT`) e inserir dados (`INSERT`) em uma tabela chamada `clientes`, e você deseja revogar a permissão de inserir dados:

```sql
REVOKE INSERT ON clientes FROM 'usuario1';
```

#### **Revogar todos os privilégios de um usuário**
Se um usuário tem acesso completo a um banco de dados e você quer revogar tudo:

```sql
REVOKE ALL PRIVILEGES ON banco_de_dados.* FROM 'usuario1';
```

#### **Revogar privilégios em uma coluna específica**
Se um usuário tem acesso de leitura (`SELECT`) em uma coluna específica, como `email` na tabela `clientes`, e você deseja revogar:

```sql
REVOKE SELECT (email) ON clientes FROM 'usuario1';
```

---

### **Considerações**
1. **Privilégios Herdados**: Em sistemas como PostgreSQL, se um usuário herda privilégios de um papel (role), pode ser necessário revogar os privilégios do papel ou remover o usuário do papel.
   ```sql
   REVOKE admin FROM usuario1;
   ```

2. **Impacto Limitado**: O comando `REVOKE` só remove os privilégios explicitamente concedidos ao usuário. Se ele ainda herdar permissões de outro papel ou grupo, continuará com acesso.

3. **Removendo SUPERUSER**: Em sistemas que suportam o privilégio de superusuário (como PostgreSQL), você pode revogar esse privilégio com o comando:
   ```sql
   ALTER ROLE usuario1 NOSUPERUSER;
   ```

4. **Acompanhamento**: É uma boa prática verificar os privilégios do usuário após a revogação para garantir que ele tem apenas as permissões esperadas:
   ```sql
   SHOW GRANTS FOR 'usuario1';
   ```


# Admin
o termo **"admin"** é comumente utilizado no contexto de privilégios em sistemas de gerenciamento de banco de dados (DBMS). No entanto, a palavra **"admin"** pode ser usada de diferentes formas dependendo do sistema e do contexto específico:

---

### **Admin como Superusuário**
Em muitos DBMS, como MySQL, PostgreSQL e outros, o "admin" é um usuário especial ou um grupo de usuários com privilégios elevados (ou mesmo globais). Esse usuário pode realizar qualquer operação no banco de dados, como:

- Criar e remover bancos de dados.
- Gerenciar tabelas, colunas, índices e registros.
- Conceder e revogar privilégios de outros usuários.
- Gerenciar backups e restaurar dados.

#### **Exemplo no MySQL:**
O usuário `root` geralmente age como o administrador padrão, com permissões para realizar todas as tarefas.

```sql
GRANT ALL PRIVILEGES ON *.* TO 'admin'@'localhost' IDENTIFIED BY 'senha123';
```

Nesse caso:
- O usuário **admin** é criado com privilégios globais.
- Ele pode acessar todos os bancos de dados (`*.*`).

---

### **Admin como Papel/Grupo**
Em sistemas mais avançados, como PostgreSQL ou SQL Server, "admin" pode ser configurado como um **papel (role)**. Um papel pode ser atribuído a vários usuários e ter privilégios específicos. 

#### **Exemplo no PostgreSQL:**
```sql
CREATE ROLE admin WITH SUPERUSER CREATEDB CREATEROLE LOGIN PASSWORD 'senha123';
GRANT admin TO usuario1, usuario2;
```
- O papel **admin** é configurado como um superusuário.
- Ele pode ser atribuído a múltiplos usuários.

---

### **Admin como Prefixo ou Nome Padrão**
- Alguns DBMS permitem que você crie usuários chamados `admin` por padrão.
- No entanto, **evitar** usar `admin` como nome genérico para usuários é uma boa prática de segurança. Nomes genéricos são alvos comuns de ataques.

---

### **Considerações de Segurança**
1. **Privilégios Limitados:** Conceda o menor número possível de privilégios ao usuário admin, exceto quando for realmente necessário.
2. **Senha Forte:** Certifique-se de que o usuário admin tenha uma senha forte e única.
3. **Logs de Auditoria:** Monitore o uso do usuário admin para evitar acessos indevidos.

---

### **É possível usar "admin" como nome de usuário ou papel?**
Sim, é totalmente possível e funcional. Contudo:
- Em sistemas que permitem hierarquias de usuários (ou papéis), **"admin"** geralmente designa um superusuário.
- Evite expor diretamente um usuário chamado "admin" se não for necessário, e prefira trabalhar com papéis atribuídos a usuários específicos.
