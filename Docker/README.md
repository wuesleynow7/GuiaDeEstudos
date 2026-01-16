### Provedores Cloud

## O que é um Provedor Cloud?

Um **provedor cloud** é uma empresa ou organização que oferece serviços de computação em nuvem, fornecendo recursos como:

- Armazenamento.
- Processamento.
- Banco de dados.
- Redes.
- Inteligência artificial.

Esses serviços são disponibilizados sob demanda por meio da internet, permitindo que usuários e empresas utilizem infraestrutura e software sem precisar gerenciá-los diretamente em hardware físico local.

---

## Características de um Provedor Cloud

1. **Escalabilidade**: Permite aumentar ou diminuir os recursos conforme a necessidade.
2. **Pagamentos sob demanda**: Cobrança baseada no uso real (pay-as-you-go).
3. **Acessibilidade**: Acesso de qualquer lugar com uma conexão à internet.
4. **Gerenciamento simplificado**: Manutenção, segurança e atualizações gerenciadas pelo provedor.
5. **Confiabilidade**: Alta disponibilidade e redundância para minimizar interrupções.

---

## Principais Categorias de Serviços Cloud

### 1. **IaaS (Infrastructure as a Service)**
- Fornece infraestrutura virtualizada, como servidores e armazenamento.
- **Exemplos**: Amazon Web Services (AWS), Microsoft Azure.

### 2. **PaaS (Platform as a Service)**
- Oferece plataformas para desenvolvimento e implantação de aplicativos.
- **Exemplos**: Google Cloud Platform (GCP), Heroku.

### 3. **SaaS (Software as a Service)**
- Fornece software pronto para uso diretamente pela internet.
- **Exemplos**: Google Workspace, Microsoft 365.

---

## Exemplos de Provedores Cloud

- **Amazon Web Services (AWS)**.
- **Microsoft Azure**.
- **Google Cloud Platform (GCP)**.
- **IBM Cloud**.
- **Oracle Cloud**.
- **DigitalOcean**.

---

Provedores cloud atendem desde pequenas startups até grandes corporações e governos, oferecendo flexibilidade e redução de custos operacionais.


# Docker
## Que problema ele resolve?
Quando você tem uma aplicação rodando na seu computador local e ela vai para um servidor de produção, no seu computador você tinha os arquivos da sua aplicação,
mas todos esses arquivos foram para o servidor? a versão do software é a mesma do seu computador local? a configuração do seu ambiente local é a mesma do servidor/ambiente em produção?


## Docker vs Virtual Machine(VM)
A diferença basicamente é que você consegue rodar varias aplicações de forma isolada utilizando o mesmo sistema operacional e o mesmo hardware. Outro ponto é que você consegue rodar a aplicação mais rápido do que na VM e gasta menos recurso.
![docker](./img/dokerxVM.png)
## Para que serve?
É uma plataforma que foi criada para você construir, rodar e transferir aplicações do seu ambiente de testes ou de desenvolvimento para o ambiente em produção.
Docker é uma plataforma que facilita a criação, o gerenciamento e a execução de aplicações em **containers**. Containers são ambientes isolados que contêm tudo o que a aplicação precisa para funcionar, como o código, bibliotecas e dependências. 

`Imagine que você está organizando uma festa. Para garantir que tudo esteja certo, você precisa de um espaço, alimentos, bebidas, decoração, e música. Agora, pense no Docker como uma "caixa de festa". Ele serve para **empacotar** tudo o que você precisa para que a festa aconteça, em qualquer lugar que você queira. Em vez de se preocupar com cada detalhe toda vez que organiza uma festa, você simplesmente leva sua "caixa de festa" pronta para qualquer lugar.`

## O que ele faz?

- Docker permite **empacotar** a aplicação e suas dependências em um container, garantindo que a aplicação funcione da mesma forma em qualquer lugar.
- Ele facilita o processo de **desenvolvimento** e **implantação** de software, ao eliminar problemas como "funciona na minha máquina, mas não no servidor".
- Com Docker, você pode rodar múltiplas aplicações isoladas em um mesmo sistema sem conflitos.


`Docker ajuda você a **empacotar** sua aplicação (como a "caixa de festa") com tudo o que ela precisa: código, bibliotecas, e dependências. Assim, você tem certeza de que a "festa" vai funcionar do mesmo jeito, seja na sua casa ou na casa de um amigo.` 

- `Quando você usa Docker, é como garantir que a "caixa de festa" tenha tudo para funcionar, não importa onde você a leve.`
- `Ele elimina problemas como "funciona na minha máquina, mas não no servidor", assim como uma festa que funciona na sua casa, mas dá errado na casa de outro por falta de algo essencial.`

## Por que ele é importante?

- **Consistência**: O Docker garante que as aplicações rodem da mesma forma em diferentes ambientes (seja na máquina do desenvolvedor ou no servidor de produção).
- **Eficiência**: Como os containers compartilham o kernel do sistema operacional, eles são mais leves e rápidos do que máquinas virtuais tradicionais.
- **Escalabilidade**: Docker facilita a escalabilidade de aplicações, tornando mais fácil criar, destruir e replicar containers conforme a demanda.
- **Portabilidade**: Um container criado em um ambiente pode ser facilmente transportado e executado em outro, sem a necessidade de ajustes complexos.

Em resumo, Docker simplifica o desenvolvimento e a entrega de software, permitindo que aplicações funcionem de maneira previsível e eficiente, independente do ambiente em que estão sendo executadas.

- `**Consistência**: Usar Docker é como montar uma "caixa de festa" que garante que a mesma festa pode ser realizada em qualquer lugar, seja na sua casa ou em qualquer outro lugar. Todos os ingredientes estão lá, prontos e configurados.`

- `**Eficiência**: Ao invés de montar uma "festa" do zero toda vez, com Docker você economiza tempo porque a "caixa" já está pronta, com tudo o que você precisa, sem desperdício ou peso extra.`

- `**Escalabilidade**: Se mais pessoas aparecem para a festa, com Docker você pode replicar facilmente a mesma "caixa de festa" várias vezes, sem complicações. Você só precisa multiplicar o que já está pronto, sem esforço extra.`

- `**Portabilidade**: Se você quiser levar a "festa" para outro lugar, o Docker permite que você mova a "caixa de festa" para onde quiser, sem se preocupar em reconfigurar tudo.`

`Em resumo, o Docker simplifica o desenvolvimento e a entrega de software, como se você tivesse uma "caixa mágica" que garante que sua aplicação (ou festa) vai funcionar de forma previsível e eficiente, não importa onde você esteja.`

## Como ele funciona?
- Quando criamos um App back,front,banco de dados, e esta tudo funcionando na sua máquina, mas quando colocado em produção ele nao funciona, ou por causa dos arquivos, 
versao, ou configuração do ambiente local é diferente do ambiente de producao, com o docker podemos enviar tudo isso dentro de um `pacote/container` para testar, 
devemos testa-lá e a ferramenta que proporciona isso é o `docker` onde o fazemos o  seguinte: Temos nosso App, primeiro criamos um arquivo dentro dele `dockerfile` 
dentro dele passaremos alguns parametros para que a imagem seja criada, esse `dockerfile`sera responsavel por criar um `imagem` que dentro dela estará um pedaço do
`sistema operacional`,`ammbiente, ex: node`, `files`,`bibliotecas`, `variaveis`, ou seja todas as dependencias para que sua aplicação `rode fora da sua maquina`. Após
criarmos a imagem ela será colocada dentro de um `container` com essa relação container/imagem você consegue fazer a transferência de ambientes de desenvolvimentos para
ambientes de produção/testes.

![docker](./img/comofuncia.png)
![docker](./img/comofuncia2.png)

## Docker hub
- Funciona igual ao github é um `repositorio de containers` onde conseguimos colocar nossa imagen la dentro, depois de `containerizar` nosso App, enviamos ao `registry docker hub` 

![docker](./img/dockerhub.png)


## Criando a primeira imagem:(criando e convertendo a aplicação para uma imagem)
- Precisamos converter nosso arquivo App.js para uma imagem docker, para isso precisamo de uma arquivo chamado `dockerfile` nele constam as configurações do docker e deve estar dentro da mesma pasta do projeto
- Dentro desse arquivo vamos colocar o `sistema operacional, transição dos arquivos do local para dentro da imagem`, entoa precisamos passar informações para que o monte a imagem

### Criando o arquivo Dockerfile
1) Crie o arquivo Dockerfile na raiz do projeto;

2) Vamos no site do dockerhub e escolhemos uma imagem de acordo com sua aplicação: https://hub.docker.com/search?badges=official

3) Após escolher copie e cole o nome e coloque no Dockerfile;

![docker](./img/testando_docker.png)

#### Comandos para criar img:
- `docker build -t nomeDaImagem .`

#### Comandos para rodar:
- `docker run nomeDaImagem`

#### Para verificar se a imagem do `sistema operacional` funcionou: dê um `ls` e veja se mostra todos os diretorios e teste a versão da linguagem utilizada, exemplo: `node --version`
- `docker run -it nomeDaImagem sh`

#### Comando que lista todas as img:
- `docker images`

### Verifica o status do Daemon
- `sudo systemctl status docker`

# Docker img e Containers

No Docker, **containers** e **img** são conceitos fundamentais, mas têm funções distintas:

---

### **1. img Docker**
- **Definição**: Uma **imagem** é um arquivo imutável que contém o conjunto de instruções e todas as dependências necessárias para executar uma aplicação. É como uma "fotografia" ou blueprint de um ambiente.
- **Função**: Serve como base para criar containers.
- **Características**:
  - É apenas leitura.
  - Contém o sistema operacional, bibliotecas, e o software necessário.
  - Pode ser armazenada em um registro (como o Docker Hub) para ser compartilhada ou reutilizada.

- **Exemplo**:  
  Uma imagem pode conter:
  - Um sistema operacional (como Ubuntu ou Alpine).
  - Um servidor web (como Nginx ou Apache).
  - Uma aplicação específica (como um site ou API).

---

### **2. Containers Docker**
- **Definição**: Um **container** é uma instância de uma imagem em execução. Ele é o ambiente isolado e funcional baseado na imagem.
- **Função**: Serve para rodar a aplicação.
- **Características**:
  - É uma camada de leitura e escrita criada a partir de uma imagem.
  - Pode ser iniciado, parado, pausado, e removido.
  - É efêmero (os dados escritos no container não persistem após sua destruição, a menos que volumes sejam usados).

- **Exemplo**:
  Se uma imagem representa um **blueprint**, o container é a **casa construída e funcional baseada nesse blueprint**.

---

### **Diferenças-chave**:
| Aspecto              | **Imagem**                                    | **Container**                                  |
|----------------------|-----------------------------------------------|-----------------------------------------------|
| **Estado**           | Imutável                                     | Mutável                                       |
| **Finalidade**       | Base para criar containers                   | Ambiente isolado para executar aplicações     |
| **Armazenamento**    | Salvo em registro local/remoto               | Efêmero (a menos que use volumes)            |
| **Execução**         | Não executa diretamente                      | É a imagem em execução                       |

---

### **Resumo prático**:
1. Crie uma **imagem** para encapsular sua aplicação e dependências.  
2. Use essa imagem para criar um **container**, que será a execução prática da aplicação.

Então resumindo:
Uma imagem é uma `cut-down os`, ou seja, ela tem dentro dela os seguintes componentes:

-  `sistema operacional la dentro`
-  `Bibliotecas(necessárias)`
-  `Arquivos de aplicação(necessárias)`
-  `Variaveis de ambiente`

Uma imagem contém tudo o que é necessário para sua aplicação funcionar

Ja os Containers tem uma outra função, Um container é uma instância de uma imagem em execução. Ele é o ambiente isolado e funcional baseado na imagem.

-  `Parecido com um VM(isolada)`
-  `Pode-se (iniciar/parar)`
-  `É considerado um (processo)`
-  `Variaveis de ambiente`

## Instruções no dockerfile

- `FROM`: É para especificar qual a imagem voce vai usar `[linux,mac]` e plataforma que vai rodar`[node,python]`;

- `WORKDIR`: Nossa aplicação está dentro de uma pasta, no nosso caso na pasta `/app` se ao invés de de colocaramos cada comando `"vai na pasta ..."` colocamos `WORKDIR` que ele vai trabalhar sobre tudo que está dentro da pasta `/app`;

- `COPY/ADD`: Serve para copiar(arquivos locais) e adicionar todos os arquivos que fazem parte da minha aplicação, então é aqui que enviamos todos os arquivos para minha  `imagem`;

- `RUN`: Serve para colocar a aplicação em funcionamento;

- `ENV(environment)`: São as configurações do ambiente, exemplo: O que preciso dentro do meu linux para rodar a aplicação;

- `EXPOSE`: serve para informar quais portas dentro do container devem ser expostas, ou seja, estarão disponíveis para comunicação externa.

Sintaxe:

EXPOSE `<porta>[/<protocolo>]`
- Porta: Número da porta exposta (exemplo: 80).
- Protocolo (opcional): tcp (padrão) ou udp.

Exemplos:

- EXPOSE 80         # Expõe a porta 80 usando o protocolo TCP
- EXPOSE 8080/udp   # Expõe a porta 8080 usando o protocolo UDP

- `USER`: usuario que ira executar a aplicação

Depois que a aplicação estiver rodando você pode rodar alguns comandos como `CMD` e `ENTRYPOINT`.


Depende do seu objetivo com o container e a imagem. Aqui está uma visão geral de boas práticas para gerenciar containers e imagens no Docker:

---

### 1. **Se deve parar um container:**
   - **Sim**, se você não precisa mais que ele esteja em execução no momento.
   - Para parar um container:
     ```bash
     docker stop <nome_ou_id_do_container>
     ```
   - Exemplo:
     ```bash
     docker stop primeiraimagem
     ```

   - Para verificar os containers em execução:
     ```bash
     docker ps
     ```

---

### 2. **Se deve apagar o container:**
   - **Sim**, se não precisará mais dele. 
   - Remover um container libera espaço e evita acúmulo desnecessário.
   - Para apagar:
     ```bash
     docker rm <nome_ou_id_do_container>
     ```
   - Exemplo:
     ```bash
     docker rm primeiraimagem
     ```

   - **Nota:** Só é possível apagar containers que já foram parados.

---

### 3. **Se deve apagar a imagem:**
   - **Depende:**
     - **Sim**, se você não precisa mais da imagem ou quer liberar espaço.
     - **Não**, se planeja reutilizar a imagem para criar novos containers no futuro.

   - Para apagar a imagem:
     ```bash
     docker rmi <nome_ou_id_da_imagem>
     ```
   - Exemplo:
     ```bash
     docker rmi primeiraimagem
     ```

   - **Nota:** Só é possível remover imagens que não estejam associadas a containers ativos.

---

### Resumo prático:
| Ação               | Quando fazer                                       |
|--------------------|--------------------------------------------------|
| **Parar container** | Quando não precisa mais que ele execute agora.    |
| **Apagar container** | Quando não vai usá-lo novamente ou precisa liberar espaço. |
| **Apagar imagem**   | Quando não precisa mais dela e quer liberar espaço. |

---

Se quiser manter as imagens e containers organizados, você pode:
- Usar `docker prune` para limpar recursos não utilizados:
  ```bash
  docker container prune  # Apaga todos os containers parados
  docker image prune      # Apaga todas as imagens sem uso
  ```

Isso ajuda a evitar o acúmulo desnecessário. 🚀

Você pode remover imagens no Docker usando o comando `docker rmi`. Abaixo está um guia detalhado para deletar imagens específicas.

### Listar as Imagens Docker
Primeiro, visualize as imagens disponíveis com:
```bash
docker images
```

Isso exibirá informações semelhantes ao que você postou.

---

### Remover Imagens Específicas
Use o comando abaixo para remover uma imagem específica:
```bash
docker rmi <IMAGE_ID>
```

Por exemplo, para deletar a imagem com o ID `ff42a4fd704b`:
```bash
docker rmi ff42a4fd704b
```

---

### Remover Imagens "Dangling" (Sem Nome ou Tag)
Para remover imagens com `<none>` (imagens órfãs ou intermediárias), use:
```bash
docker image prune
```
Isso remove todas as imagens não utilizadas.

---

### Remover Todas as Imagens
Se quiser deletar **todas as imagens** do Docker:
```bash
docker rmi $(docker images -q)
```

---

### Observações
1. **Contêineres Dependentes**: Se uma imagem estiver sendo usada por algum contêiner (mesmo que parado), você precisará remover o contêiner antes:
   ```bash
   docker rm <CONTAINER_ID>
   ```
2. **Remoção Forçada**: Para forçar a remoção de uma imagem (mesmo usada), adicione a flag `-f`:
   ```bash
   docker rmi -f <IMAGE_ID>
   ```

### Exemplo para o Seu Caso
Com base nas imagens listadas:
```bash
docker rmi ff42a4fd704b a62c79a205cf efe5c5471499 f0875ad034d3 26d10f92c8ea
```

Pronto! Agora as imagens serão removidas conforme necessário. 😊


# Rodando a aplicação
### **Como iniciar um contêiner de aplicativo usando Docker**

Agora que você criou uma imagem do Docker, pode executar o aplicativo em um contêiner. Para isso, utilizamos o comando `docker run`. Vamos entender como funciona e os principais parâmetros.

---

#### **Passo a passo para executar o contêiner:**

1. **Comando básico:**
   Use o comando a seguir no terminal:
   ```bash
   docker run -d -p 127.0.0.1:3000:3000 getting-started
   ```

   Esse comando executa o aplicativo no contêiner e o disponibiliza na sua máquina local, acessível através de `http://127.0.0.1:3000`.

---

#### **Explicação dos parâmetros:**

- **`-d` (ou `--detach`):**  
  - Significa **"desanexar"**.  
  - O contêiner será executado em **segundo plano**, permitindo que você continue usando o terminal. 
  - Sem este parâmetro, o terminal mostraria os logs do contêiner enquanto ele roda.

- **`-p` (ou `--publish`):**  
  - Cria um mapeamento de portas entre a máquina **host** (sua máquina) e o contêiner.
  - **Formato:** `HOST:CONTAINER`, onde:
    - **`HOST`**: Porta disponível na sua máquina local (ex.: `127.0.0.1:3000`).
    - **`CONTAINER`**: Porta onde o aplicativo está rodando no contêiner (ex.: `3000`).

  Nesse exemplo, você está **publicando** a porta `3000` do contêiner na sua máquina local em `127.0.0.1:3000`. Assim, o aplicativo fica acessível no navegador via `http://localhost:3000`.

- **`getting-started`:**  
  - É o nome da **imagem** que você criou. Substitua este nome pelo nome da imagem que você realmente construiu.

---

#### **Dicas úteis:**
- Para verificar se o contêiner está rodando, use:
  ```bash
  docker ps
  ```
- Para visualizar os logs do contêiner em segundo plano:
  ```bash
  docker logs <container-id>
  ```
  Substitua `<container-id>` pelo ID do contêiner retornado pelo comando `docker ps`.

Se precisar de mais ajuda ou quiser explorar outros recursos do Docker, é só perguntar! 😊

https://docs.docker.com/get-started/workshop/02_our_app/

para remover uma imagem `docker image remove nomeDaImagem`

comando para renomerar uma imagem ` docker image tag app:latest app:v1.0.0  `

comando para compartilhar uma imagem no dockerhub `docker push nomeDoRepositorio/app:v1.0.1` caso voce atualize algo tem que refazer o processo de criar imagem e tag antes de subir para dockerhub.

comando para salvar uma imagem `docker image save -o nomeDoArquivoASerSalvo.tar nomeDoArquivoDeOrigem:tag`

comando para carregar uma imagem `docker image load -i nomeDaImagem.tar`

# containers

comando para mudar o nome do container `docker run -d --name nomeContainer`
comando para ver os logs `docker logs` ou  `docker logs --help`

# Portas docker, portas virtuais

comando para `docker run -d -p 80:3000 --name nomeDaImagem app:v2`

![docker](./img/mapeamento.png)

para qualquer comando podemos usar o `--help` após o comando, exe `docker -rm --help` isso mostrara todas as opções de remoção
- coamndo para ver o conteudo do container `docker exec nomeDoContainer`
- comando para parar de rodar container ja criado `docker stop nomeDoContainer`
- comando para rodar container ja criado `docker start nomeDoContainer`
- comando para remover container ja criado `docker -rm nomeDoContainer`
- para ver os container que estao parados `docker ps -a`

# volumes

se criarmos algum arquivo dentro do container e removo o container, se criarmos outro container esses arquivos estarão la?
sao como backups só que se chamam assim no docker
- comando para criar um volume `docker volume create nomeDoVolume`
- comando para ver as informações do volume `docker volume inspect nomeDoVolume`
- comando para associar um volume a um container `docker run -d -p 3000:3000 --name nomeDaImagem -v nomeDoVolume:caminhoDoDiretorioLinux nomeDaImagem` 

# copiando arquivos do container para a maquina local
primeiro devemos localisar nosso container dentro de nossa maquina, depois entrar no shell dele
- comando `docker cp nomeDaOrigem nomeDoDestino` exemplo `docker cp nomeDaImagem:/nomeDoDiretorio/nomeDoArquivo .`
- comando para fazer o contrario `docker cp nomeDoArquivo nomeDaImagem:/nomeDoDiretorio`

# Docker compose
É importante para separar o front-end do back-end e banco de dados, ao inves de rodar todos no mesmo container rodamos eles separados cada um em um 
container. Com isso até o load da aplicação é distribuido isso é chamado de `multi container` 

# YAML
É um formato de arquivo de configuração que permite escrever uma lista de containers e suas configurações em um arquivo de texto.
A identação é importante para dizer o que esta dentro de cada diretório
![docker](./img/yaml.png)

Nesse exemplo forntend, backend, db estão dentro do diretorio services, volumes é outro diretório.

# Criando um docker compose file
Você pode escrevere dentro dele ou separado que fica melhor, ex: 
![docker](./img/yaml.png)

