# Guia Completo: Provedores Cloud e Docker

## Sumário

1. [Provedores Cloud](#provedores-cloud)
   - [O que é um Provedor Cloud?](#o-que-é-um-provedor-cloud)
   - [Características de um Provedor Cloud](#características-de-um-provedor-cloud)
   - [Principais Categorias de Serviços Cloud](#principais-categorias-de-serviços-cloud)
   - [Exemplos de Provedores Cloud](#exemplos-de-provedores-cloud)

2. [Docker](#docker)
   - [Que problema ele resolve?](#que-problema-ele-resolve)
   - [Docker vs Virtual Machine (VM)](#docker-vs-virtual-machine-vm)
   - [Para que serve?](#para-que-serve)
   - [O que ele faz?](#o-que-ele-faz)
   - [Por que ele é importante?](#por-que-ele-é-importante)
   - [Como ele funciona?](#como-ele-funciona)
   - [Docker Hub](#docker-hub)
   - [Criando a primeira imagem](#criando-a-primeira-imagem)
   - [Docker: Imagens vs Containers](#docker-imagens-vs-containers)

---

## Provedores Cloud

### O que é um Provedor Cloud?

Um **provedor cloud** é uma empresa ou organização que oferece serviços de computação em nuvem, fornecendo recursos como:

- Armazenamento.
- Processamento.
- Banco de dados.
- Redes.
- Inteligência artificial.

Esses serviços são disponibilizados sob demanda por meio da internet, permitindo que usuários e empresas utilizem infraestrutura e software sem precisar gerenciá-los diretamente em hardware físico local.

### Características de um Provedor Cloud

1. **Escalabilidade**: Permite aumentar ou diminuir os recursos conforme a necessidade.
2. **Pagamentos sob demanda**: Cobrança baseada no uso real (pay-as-you-go).
3. **Acessibilidade**: Acesso de qualquer lugar com uma conexão à internet.
4. **Gerenciamento simplificado**: Manutenção, segurança e atualizações gerenciadas pelo provedor.
5. **Confiabilidade**: Alta disponibilidade e redundância para minimizar interrupções.

### Principais Categorias de Serviços Cloud

#### 1. **IaaS (Infrastructure as a Service)**
- Fornece infraestrutura virtualizada, como servidores e armazenamento.
- **Exemplos**: Amazon Web Services (AWS), Microsoft Azure.

#### 2. **PaaS (Platform as a Service)**
- Oferece plataformas para desenvolvimento e implantação de aplicativos.
- **Exemplos**: Google Cloud Platform (GCP), Heroku.

#### 3. **SaaS (Software as a Service)**
- Fornece software pronto para uso diretamente pela internet.
- **Exemplos**: Google Workspace, Microsoft 365.

### Exemplos de Provedores Cloud

- **Amazon Web Services (AWS)**.
- **Microsoft Azure**.
- **Google Cloud Platform (GCP)**.
- **IBM Cloud**.
- **Oracle Cloud**.
- **DigitalOcean**.

Provedores cloud atendem desde pequenas startups até grandes corporações e governos, oferecendo flexibilidade e redução de custos operacionais.

---

## Docker

### Que problema ele resolve?

Quando você tem uma aplicação rodando no seu computador local e ela vai para um servidor de produção, surgem várias perguntas: 
- Todos os arquivos foram para o servidor?
- A versão do software é a mesma do seu computador local?
- A configuração do seu ambiente local é a mesma do servidor ou ambiente de produção?

### Docker vs Virtual Machine (VM)

A diferença é que com o Docker você consegue rodar várias aplicações de forma isolada utilizando o mesmo sistema operacional e hardware. Além disso, é mais rápido e consome menos recursos do que uma VM.

![docker](./img/dokerxVM.png)

### Para que serve?

Docker é uma plataforma criada para construir, rodar e transferir aplicações entre ambientes de desenvolvimento, testes e produção. Ele utiliza **containers**, ambientes isolados que contêm tudo o que a aplicação precisa para funcionar (código, bibliotecas, dependências). 

Imagine que você está organizando uma festa. Para garantir que tudo esteja certo, você precisa de um espaço, alimentos, bebidas, decoração e música. O Docker é como uma "caixa de festa" que empacota tudo o que você precisa, pronta para ser usada em qualquer lugar.

### O que ele faz?

- **Empacotamento**: Garante que a aplicação funcione da mesma forma em qualquer lugar.
- **Desenvolvimento e implantação**: Elimina problemas como "funciona na minha máquina, mas não no servidor".
- **Isolamento**: Permite rodar múltiplas aplicações no mesmo sistema sem conflitos.

### Por que ele é importante?

1. **Consistência**: Aplicações rodam igualmente em diferentes ambientes.
2. **Eficiência**: Containers são mais leves e rápidos do que VMs.
3. **Escalabilidade**: Facilita a criação e destruição de containers conforme a demanda.
4. **Portabilidade**: Containers podem ser transportados e executados facilmente em outros ambientes.

### Como ele funciona?

Quando criamos um aplicativo (backend, frontend, banco de dados) e ele funciona na nossa máquina, mas apresenta problemas em produção, o Docker resolve isso empacotando tudo em um **container**. Dentro desse container estão:

- Sistema operacional.
- Ambiente (ex: Node.js).
- Arquivos e bibliotecas.
- Variáveis e dependências necessárias.

O processo é:
1. Criar um arquivo `Dockerfile` com os parâmetros para gerar uma imagem.
2. Criar a imagem, que contém todo o ambiente configurado.
3. Usar a imagem para criar containers que podem ser executados em diferentes ambientes.

![docker](./img/comofuncia.png)
![docker](./img/comofuncia2.png)

### Docker Hub

- É um repositório de containers, semelhante ao GitHub.
- Permite armazenar e compartilhar imagens.

![docker](./img/dockerhub.png)

### Criando a primeira imagem

#### Passos:

1. Crie um arquivo `Dockerfile` na raiz do projeto.
2. Escolha uma imagem base no Docker Hub (https://hub.docker.com/search?badges=official).
3. Adicione ao `Dockerfile` as configurações necessárias para sua aplicação.

#### Comandos principais:

- Criar imagem:
  ```bash
  docker build -t nomeDaImagem .
  ```
- Rodar container:
  ```bash
  docker run nomeDaImagem
  ```
- Listar imagens:
  ```bash
  docker images
  ```
- Verificar se a imagem funcionou:
  ```bash
  docker run -it nomeDaImagem sh
  ```
- Status do Docker Daemon:
  ```bash
  sudo systemctl status docker
  ```

### Docker: Imagens vs Containers

#### Diferenças principais:

| Aspecto              | **Imagem**                                    | **Container**                                  |
|----------------------|-----------------------------------------------|-----------------------------------------------|
| **Estado**           | Imutável                                     | Mutável                                       |
| **Finalidade**       | Base para criar containers                   | Ambiente isolado para executar aplicações     |
| **Armazenamento**    | Salvo em registro local/remoto               | Efêmera (a menos que use volumes)            |
| **Execução**         | Não executável                              | Executável                                    |

---

Em resumo, Docker simplifica o desenvolvimento e a entrega de software, garantindo que aplicações rodem de forma previsível, eficiente e consistente em qualquer ambiente.

