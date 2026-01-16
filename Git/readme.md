# Guia Completo: Banco de dados

## Sumário 
 ![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)
### 1. [O que é Git]()
---
### 2. [Comandos básicos do Git](#comandos-básicos)
---
### 3. [Cenários possiveis (básicos)](#cenários-básicos)

   - [Cenário 1: Criar um projeto do zero e suas branches](#cenário-1-criar-um-projeto-do-zero-e-suas-branches)
   - [Cenário 2: Clonar um Repositório e Criar Branches para Contribuir](#cenário-2-clonar-um-repositório-e-criar-branches-para-contribuir)
   - [Cenário 3: Resolver Conflitos ao Atualizar a Branch Local](#cenário-3-resolver-conflitos-ao-atualizar-a-branch-local)
   - [Cenário 4: Sincronizar com o Repositório Remoto](#cenário-4-sincronizar-com-o-repositório-remoto)
   - [Cenário 5: Trabalhar em um Fork de Repositório](#cenário-5-trabalhar-em-um-fork-de-repositório)
   - [Cenário 6: Criar um Tag para Identificar uma Versão](#cenário-6-criar-um-tag-para-identificar-uma-versão)
   - [Cenário 7: Parar uma tarefa para resolver uma tarefa solicitada](#cenário-6-criar-um-tag-para-identificar-uma-versão)
---
### 4. [Tags](#tags)
---
### 5. [Gitflow](#gitflow)
---
### 6. [Conventional commits](#conventional-commits)
---



<br><br><br>

# Comandos básicos 

* `git init` inicia o controle de versão com repositório local;
* `git add .` adiciona ao stage os arquivos do repositório local;
* `git commit -m "mensagem"` realiza o commit dos arquivos;
* `git push origin minha-nova-branch)` envia a branch e suas alterações para o repositório remoto
* `git push` envia os arquivos para o repositório remoto;
* `git clone <link do repositorio> .` clona todos os arquivos do repositório.
* `git clone <link do repositorio>` clona a pasta do repositório.
* `git pull` puxa as alterações do repositório remoto
* `git log` informa todos os detalhes dos commits em ordem cronológica
* `git checkout <nome do arquivo>` faz o rollback(voltar) ultimo estado do arquivo salvo lá no github
* `git show <tag>` mostra todos os commits e alterações feitas na versão
* `git checkout <tag>` muda para a versao selecionada, isso permite ver melhor o que tem na versão
* `git push origin <tag>` envia só a versão selecionada para o repositório remoto;
* `git push origin --tags` envias todas as tags(versões) do seu código para o repositório remoto

<br><br><br><br><br>

# Maneiras de criar um repositório (local no seu pc)

```bash
#criando um repositorio local(nossa maquina) com git init, a branch que fica na maquina é a MASTER depois temos que altera-la. e quando faço por esse modo tem que fazer varias configurações 
   -git init
	-git add README.md
	-git commit -m "mensagem"

# temos que trocar o nome da MASTER para main no repositório local
	-git branch -M main 

# temos que conectar ao repositorio remoto, pois por enquanto ele esta na nossa maquina, local  		
	-git remote add origin http://...	
	-git push -u origin main		# subir os arquivos


#ou enviar um repositório existente a partir da linha de comando.
# temos que conectar ao repositorio remoto, pois por enquanto ele esta na nossa maquina, local
	-git remote add origin http://...

# temos que conectar ao repositorio remoto, pois por enquanto ele esta na nossa maquina, local	
	-git branch -M main     		
	-git push -u origin main		# subir os arquivos

```
<br><br>
# É mais fácil criar remotamente (direto no github e clonar)

#### Porém, se você tiver criado uma pasta e fizer o clone ele criará uma pasta dentro da pasta que você criou e nela estará o repositório, a imagem abaixo mostra isso:

```bash
git clone https://github.com/wuesleynow7/Treino-C-Cpp.git   
```
![criei minha pasta e clonei1](./criei%20minha%20pasta%20e%20clonei.png)
#### E fica assim no vscode!
![criei minha pasta e clonei2](./criei%20minha%20pasta%20e%20clonei2.png)

# ou você pode clonar direto na area de trabalho que ficaria separado e proto para uso

![clone direto na area de trabalho](./direto%20na%20area%20de%20trabalho.png)

<br><br><br><br><br>

### trabalhando com branchs:
* `git branch` mostra as branches do repositório local;
* `git branch -a` mostra todas as branches do repositório local e remoto, as que tiverem `origin` são branchs remotas, esse comando também 
ja faz um `fetch` das branches remotas
* `git branch minha-nova-branch` cria uma nova branch a partir da branch atual em que você está;
* `git switch nome_da_branch` muda para a branch e clona o "estado" da branch em que você estava sem afetar a branch exixtente;
* `git checkout <nome da branch>` muda para a branch
* `git checkout -b "nome-da-branch"` cria e ja muda para nova branch Importante: Suas alterações não são perdidas ao mudar de branch, desde que não tenha feito git add e git commit antes.
* `git fetch -a` puxa todas as branches do repositório remoto que são diferentes das que tem no seu repositório local com seu conteúdo

```bash
#apos fazer as alterações na sua branch recentemente criada para fazer o push ao inves de origin main será:

git push origin <nome da branch>

# isso colocar tando o seu arquivo que alterou quanto a branch no repositorio remoto
```

* `git merge <nome da branch>` puxa, mescla as alterações feitas em uma branch, tem de ser feito na branch que quer receber as altereções e se as alterações ja foram comitadas antes do merge, não será necessário fazer depois disso. Só será preciso fazer o `push origin main`;
* `git merge -m "mensagem"` puxa, mescla as alterações feitas em uma branch, tem de ser feito na branch que quer receber as altereções;
* `git branch -d <nome-da-branch>` deleta uma branch

# **Revertendo os commits que foram enviados**

   1. **O método mais seguro**:
   - O comando git revert é o mais seguro e recomendado para reverter commits que já foram compartilhados (ou seja, você já fez o git push).
   
   - **Como funciona:**
      - Ele não apaga o commit original.

      - Ele cria um novo commit que desfaz as mudanças introduzidas pelo commit que você está revertendo.

      - Seu histórico de projeto fica preservado, mostrando o commit original e o commit de reversão.
      ```bash
      git revert HEAD
      ```
      - Se você quer desfazer um commit específico (substitua [hash] pelo ID do commit):

      ```bash
      git revert [hash_do_commit]
      ```
   2. **Usando git reset (Para commits locais/não compartilhados)**:
   - O comando git reset é usado para mover a sua branch de volta para um estado anterior. Ele é ideal para desfazer commits que ainda não foram enviados ao repositório remoto.

   - Como funciona:
      - Ele apaga os commits do histórico da sua branch local (ou os remove da branch, dependendo do modo).

      - **Atenção:** Como ele reescreve o histórico, você NÃO deve usar git reset em commits que já foram publicados e que outras pessoas possam ter usado (git pull).

      ```bash
      # Modos comuns de git reset:
      # --soft	Apaga o commit, mas mantém todas as mudanças (os arquivos modificados) na Staging Area (prontos para um novo commit).

      # --mixed (Padrão)	Apaga o commit, move as mudanças para o seu diretório de trabalho, mas as remove da Staging Area.

      # --hard	Apaga o commit e descarta permanentemente todas as alterações nos arquivos. Cuidado: você perde o trabalho!

      ```
      Para remover os dois últimos commits do histórico (mantendo as alterações):

      ```bash
      git reset --soft HEAD~2
      ```
<br><br>








* `git reset --soft HEAD` desfaz o commit feito e o arquivo volta para o stage
* `git restore --staged nome_do_arquivo` tira do stage
* `git reset --hard branchlocal/branchremota` resetar uma branch buscando o ultimo commit enviado para o github
* `.gitignore` não é um comando, é um arquivo que evita o envio de arquivos não desejados, basta colocar os nomes dos arquivos dentro dele

estudar mais stash:
* `git commit --amend` é usado para modificar o commit mais recente na sua branch atual.
* `git stash` retorna a ultima versão que estava na main, caso se arrependa das modificações que fez
* `git stash list` exibe todas as stash criadas
* `git stash apply <id da stash>` caso queira reverter um stash
* `git stash show -p <id da stash>` mostra o conteudo da stash
* `git gc` (garbage coletor) "coleta de lixo" permite você excluir coisas que enviou e qye consomem cache
* `git shortlog` aglomera todos os commits feitos 
* `git diff` compara as diferenças do repositório remoto com o local não é recomendável muitos arquivos, mas para um arquivo específico e 
para isso usamos ou `git diff HEAD: <nome do arquivo>` se o arquivo não estiver na raiz troque o `HEAD`, exemplo: `git diff HEAD: /diretorio/arquivo` ou para ver a branch 
inteira `git diff <nome da branch>`
* `git reflog` exibe todos os detalhes precisos feitos no repositório local é parecido com o `git log`, o tempo de expiração é de 30 dias
--- 
<br><br>

# Cenários básicos

Vamos simplificar os cenários para focar nos fundamentos do Git sem utilizar **Conventional Commits** ou **Gitflow**. Aqui estão passos básicos para criar projetos, contribuir em repositórios, e outras ações comuns no dia a dia.Esses cenários cobrem casos básicos e intermediários no Git, suficientes para projetos pessoais ou contribuições em equipe. 

---

### **Cenário 1: Criar um projeto do zero e suas branches**

#### **Passos**:

1. **Inicialize o Repositório**:
   ```bash
   mkdir meu-projeto
   cd meu-projeto
   git init
   ```

2. **Adicionar um Arquivo e Fazer o Primeiro Commit**:
   ```bash
   echo "# Meu Projeto" > README.md
   git add .
   git commit -m "Inicia o repositório com README"
   ```

3. **Criar a Branch `main` e Configurar o Repositório Remoto**:
   ```bash
   git branch -M main
   git remote add origin <URL_DO_REPOSITORIO>
   git push -u origin main
   ```

4. **Criar Outras Branches para Desenvolvimento**:
   ```bash
   git checkout -b feature/novo-recurso
   git push -u origin feature/novo-recurso
   ```

5. **Fazer Alterações na Nova Branch**:
   - Faça alterações em um arquivo, por exemplo:
     ```bash
     echo "Conteúdo do novo recurso" > novo-recurso.txt
     git add .
     git commit -m "Adiciona novo recurso"
     git push
     ```

6. **Finalizar o Trabalho na Branch**:
   - Faça o merge de volta para `main` (localmente ou via Pull Request):
     ```bash
     git checkout main
     git merge feature/novo-recurso
     git push
     ```

---
<br><br><br><br><br><br><br>

### **Cenário 2: Clonar um Repositório e Criar Branches para Contribuir**

#### **Passos**:

1. **Clone o Repositório**:
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd <PASTA_DO_REPOSITORIO>
   ```

2. **Crie uma Branch para Trabalhar**:
   - Baseie-se na `main` (ou `develop`, se existir):
     ```bash
     git checkout -b minha-contribuicao
     ```

3. **Faça Alterações e Commit**:
   - Modifique ou crie arquivos, por exemplo:
     ```bash
     echo "Alteração feita por mim" >> contribuicao.txt
     git add .
     git commit -m "Adiciona minha contribuição"
     ```

4. **Envie a Branch Remota**:
   ```bash
   git push -u origin minha-contribuicao
   ```

5. **Abrir um Pull Request (PR)**:
   - Acesse a interface do GitHub ou GitLab e crie um PR comparando sua branch com a branch de base (`main` ou `develop`).

---

<br><br><br><br><br><br><br>

### **Cenário 3: Resolver Conflitos ao Atualizar a Branch Local**

#### **Passos**:

1. **Traga Alterações da `main` para sua Branch Local**:
   ```bash
   git checkout minha-contribuicao
   git pull origin main
   ```

2. **Resolva Conflitos**:
   - Abra os arquivos com conflitos e ajuste manualmente. As marcações no arquivo serão semelhantes a:
     ```plaintext
     <<<<<<< HEAD
     Seu código atual
     =======
     Código vindo da main
     >>>>>>>
     ```
   - Após resolver, faça o commit:
     ```bash
     git add .
     git commit -m "Resolve conflitos com a main"
     ```

3. **Continue o Trabalho ou Finalize**:
   - Continue suas alterações ou finalize o PR.

---
<br><br><br><br><br><br><br>

### **Cenário 4: Sincronizar com o Repositório Remoto**

#### **Passos**:

1. **Atualizar Todas as Branches Locais**:
   ```bash
   git fetch --all
   ```

2. **Trabalhar em uma Nova Branch Baseada em `main` Atualizada**:
   - Certifique-se de que sua `main` local está sincronizada:
     ```bash
     git checkout main
     git pull origin main
     ```
   - Crie uma nova branch para desenvolvimento:
     ```bash
     git checkout -b nova-feature
     ```

3. **Enviar Mudanças da Nova Branch**:
   ```bash
   git add .
   git commit -m "Adiciona funcionalidade nova"
   git push -u origin nova-feature
   ```

---

### **Cenário 5: Trabalhar em um Fork de Repositório**

#### **Passos**:

1. **Faça o Fork no GitHub**:
   - Na interface do GitHub, clique em "Fork" para criar uma cópia do repositório.

2. **Clone o Fork**:
   ```bash
   git clone <URL_DO_SEU_FORK>
   cd <PASTA_DO_REPOSITORIO>
   ```

3. **Adicione o Repositório Original como `upstream`**:
   ```bash
   git remote add upstream <URL_DO_REPOSITORIO_ORIGINAL>
   ```

4. **Sincronize com o Repositório Original**:
   - Sempre que necessário, traga as alterações do repositório original:
     ```bash
     git fetch upstream
     git checkout main
     git merge upstream/main
     git push origin main
     ```

5. **Trabalhe em Branches no Fork e Faça PRs**:
   - Crie branches, faça alterações, e abra Pull Requests para o repositório original.

---

<br><br><br><br><br><br><br>


### **Cenário 6: Criar um Tag para Identificar uma Versão**

1. **Criar uma Tag Local**:
   ```bash
   git tag -a v1.0.0 -m "Primeira versão estável"
   ```

2. **Enviar a Tag para o Remoto**:
   ```bash
   git push origin v1.0.0
   ```

---
Sim, você está correto! Para o **Cenário 7: Parar uma tarefa para resolver uma tarefa solicitada**, você pode usar `git stash` para salvar temporariamente as alterações sem fazer commit. Assim, você pode mudar de branch, resolver a tarefa solicitada e depois voltar ao que estava fazendo.  

---
<br><br><br><br><br><br><br>

### **Cenário 7: Parar uma tarefa para resolver outra solicitada**  

#### **1️⃣ Verifique o estado atual do repositório**  
Antes de tudo, veja se há arquivos modificados ou não rastreados:  
```bash
git status
```

Se houver mudanças que ainda não foram commitadas, siga os próximos passos.

---

#### **2️⃣ Salve as alterações atuais com `git stash`**  
Antes de usar o stash, o arquivo deve estar adicionado:
```bash
git add nome_do_arquivo
```

Isso guarda temporariamente as mudanças sem fazer commit:  
```bash
git stash
```
Agora o diretório de trabalho fica limpo, permitindo que você mude de branch sem perder progresso.

> 📝 **Dica:** Para ver o que foi salvo no stash, use:  
> ```bash
> git stash list #Isso retorna uma lista de work in progress(trabalho em andamento)
> ```

---

#### **3️⃣ Mude para a branch onde resolverá a nova tarefa**  
Agora, alterne para a branch onde a nova tarefa será resolvida:  
```bash
git checkout <nome-da-branch-da-tarefa>
```
Caso precise criar uma nova branch para a tarefa:  
```bash
git checkout -b <nova-branch-da-tarefa>
```

---

#### **4️⃣ Resolva a nova tarefa**  
- Faça as modificações necessárias.  
- Adicione e faça commit das mudanças:  
  ```bash
  git add .
  git commit -m "feat(tarefa): Resolvendo a tarefa solicitada"
  ```
- Envie para o repositório remoto:  
  ```bash
  git push origin <nova-branch-da-tarefa>
  ```

Se for necessário abrir um **Pull Request (PR)**, faça isso no GitHub/GitLab.

---

#### **5️⃣ Voltar para a tarefa anterior**  
Após finalizar a tarefa solicitada, volte para a branch original:  
```bash
git checkout <branch-original>
```

---

#### **6️⃣ Recupere as alterações que estavam pausadas**  
Agora que voltou à branch original, recupere as alterações que estavam salvas no stash:  
```bash
git stash pop
```
Isso reaplica as mudanças e remove o último stash da lista, e o arquivo retorna com status de adicionado.

> 📝 **Se quiser manter o stash salvo, use `git stash apply` em vez de `pop`**.  

---

### **🛠️ Alternativa: Criar um commit temporário em vez de usar `stash`**  
Se quiser evitar o stash, pode criar um commit temporário antes de mudar de branch:  
```bash
git add .
git commit -m "WIP: Trabalho em andamento"
git checkout <nova-branch-da-tarefa>
```
Depois de finalizar a tarefa e voltar à branch original, use `git reset` para remover o commit temporário, se necessário.

---

### **🔄 Resumo do fluxo com `stash`**  
1️⃣ **Salvar as alterações:** `git stash`  
2️⃣ **Mudar para a branch da nova tarefa:** `git checkout <nova-branch>`  
3️⃣ **Resolver a tarefa, commitar e enviar ao repositório remoto**  
4️⃣ **Voltar para a branch original:** `git checkout <branch-original>`  
5️⃣ **Recuperar o trabalho pausado:** `git stash pop`  

---
 🚀
---
<br><br><br><br><br><br><br><br><br><br><br><br><br><br>

# Tags

### **O que são tags no Git?**
Tags no Git são marcadores que você pode usar para identificar pontos específicos no histórico de commits. Elas são geralmente usadas para marcar versões importantes, como lançamentos de software (ex.: `v1.0.0`, `v2.3.1`).

Existem dois tipos principais de tags no Git:

---

### **1. Tags Anotadas (Annotated Tags)**  
Essas tags são armazenadas no banco de dados do Git como objetos completos, contendo informações adicionais, como:
- Mensagem da tag.
- Autor.
- Data.
- Assinatura criptográfica (se usada).

#### **Comando para criar uma tag anotada:**
```bash
git tag -a <nome_da_tag> -m "Mensagem explicando a tag"
```

#### **Exemplo:**
```bash
git tag -a v1.0.0 -m "Primeiro lançamento oficial"
```

---

### **2. Tags Leves (Lightweight Tags)**  
São tags simples que atuam como um apontador para um commit específico, sem adicionar metadados extras.  
Elas são como um "apelido" para o commit.

#### **Comando para criar uma tag leve:**
```bash
git tag <nome_da_tag>
```

#### **Exemplo:**
```bash
git tag v1.0.0
```

---

### **Visualizar tags existentes**
Você pode listar todas as tags em um repositório usando:
```bash
git tag
```

Para ver os detalhes de uma tag anotada:
```bash
git show <nome_da_tag>
```

---

### **Compartilhando tags com o repositório remoto**
Por padrão, as tags não são enviadas ao remoto com `git push`. Para enviar uma tag específica:
```bash
git push origin <nome_da_tag>
```

Para enviar todas as tags de uma vez:
```bash
git push origin --tags
```

---

### **Deletar uma tag**
#### **Localmente:**
```bash
git tag -d <nome_da_tag>
```

#### **No remoto:**
Primeiro, delete a tag localmente e, depois, execute:
```bash
git push origin --delete <nome_da_tag>
```

---

### **Uso de tags em versões de software**
Tags são amplamente usadas para versionamento semântico (*Semantic Versioning*), seguindo o formato:
- **`MAJOR.MINOR.PATCH`**
  - **MAJOR**: Mudanças incompatíveis com versões anteriores.
  - **MINOR**: Novas funcionalidades compatíveis com versões anteriores.
  - **PATCH**: Correções de bugs compatíveis com versões anteriores.

Exemplo:
- `v1.0.0`: Primeiro lançamento.
- `v1.1.0`: Nova funcionalidade.
- `v1.1.1`: Correção de bug.

---

### **Exemplo prático**
1. Marcar um commit importante:
   ```bash
   git tag -a v2.0.0 -m "Lançamento da versão 2.0.0"
   ```
2. Ver a tag criada:
   ```bash
   git show v2.0.0
   ```
3. Enviar a tag ao repositório remoto:
   ```bash
   git push origin v2.0.0
   ```

### **Conclusão**
Tags ajudam a organizar e identificar pontos importantes no histórico de desenvolvimento, especialmente quando você está lançando novas
versões de um projeto. Elas facilitam o rastreamento de mudanças e colaboram para um versionamento claro e estruturado.

<br><br><br><br><br><br><br><br><br><br><br><br><br><br><br><br>



# Gitflow

O **Gitflow** é um modelo de branching criado por Vincent Driessen que organiza o fluxo de trabalho no Git. Ele é usado para gerenciar o desenvolvimento de software com diferentes etapas, como desenvolvimento, integração e lançamento de versões, permitindo controle e organização em projetos complexos.

No **Gitflow**, o repositório utiliza diferentes **branches** com propósitos específicos. Vamos explorar cada uma delas:

![Gitflow](./giflow.PNG)

#### As branches Main e Develop nunca serão deletadas após o commit, elas são fixas! Já as branches feature, release, hotfix vamos entrar nelas fazer o que é necessário trazer as modificações para as branches principais e elas serao excluidas. O proprio gitflow fará isso para nós.


#### Esse é o fluxo, normalmaente todos esses (merges) são feitos automaticamente pelo gitflow. É só dar o start na branch que voce quer trabalhar e quando acabar a tarefa que estava fazendo é só dar o finish branch ele ja vai atualizar automaticamente para as branches que precisam atualizar no caso (develop e main). A unica que NÃO atualiza automaticamente a (develop e main) é a feature, a feature só vai atualizar a develop, pois ainda estamos trabalhando no nosso projeto e não tem o porque a main receber essa atualização.
![Gitflow](./gitflow2.PNG)


---

### **1. `main`**
- **Propósito**: É a branch principal que contém sempre o código em produção ou estável.
- **Características**:
  - Todo o código nesta branch está testado e pronto para uso.
  - Geralmente, os commits e merges na `main` são protegidos por revisões rigorosas.

---

### **2. `develop`**
- **Propósito**: É a branch de integração principal para o desenvolvimento.
- **Características**:
  - Contém o código mais atualizado em desenvolvimento, mas que já passou por testes iniciais.
  - Quando novas funcionalidades estão completas e testadas em branches específicas (feature branches), elas são mescladas na `develop`.

---

### **3. `feature/*`**
- **Propósito**: Usada para desenvolver novas funcionalidades ou melhorias.
- **Características**:
  - Baseada na branch `develop`.
  - Nomeada de forma descritiva, por exemplo: `feature/add-login`.
  - Após finalizar a funcionalidade, é mesclada de volta para `develop`.

#### **Quando usar?**
- Ao começar a desenvolver algo novo, por exemplo, "adicionar uma página de login".

---

### **4. `release/*`**
- **Propósito**: Preparar uma nova versão para produção.
- **Características**:
  - Baseada na branch `develop`.
  - Aqui, os desenvolvedores fazem os últimos ajustes, correções de bugs e atualizam informações de versão (exemplo: arquivos de changelog).
  - Quando pronta, é mesclada para `main` (com a versão final) e para `develop` (para manter a consistência).

#### **Quando usar?**
- Quando o desenvolvimento de várias funcionalidades está completo, e é hora de preparar uma versão para lançamento.

---

### **5. `hotfix/*`**
- **Propósito**: Corrigir problemas críticos na produção.
- **Características**:
  - Baseada na branch `main`.
  - Usada para problemas que precisam de solução urgente.
  - Após corrigir o problema, a branch é mesclada na `main` (para corrigir a produção) e na `develop` (para garantir que a correção esteja no próximo ciclo de desenvolvimento).

#### **Quando usar?**
- Para corrigir bugs que apareceram em produção, como um erro que impede os usuários de usar o sistema.

---


### como usar o GITFLOW

1. **Instalação**

     ```bash
     # para linux ou mac, no caso do windows ele ja vem como extensao
     git flow init 

     # Ele fara algumas perguntas: Dar enter para [ok]
     # - nome da branch de produção [main]? voce pode escrever outro nome 
     # - nome da branch para novas versoes [develop]?
     # - nome das branchs de suporte [feature/]?
     # - nome das branchs de suporte [bugfix/]?
     # - nome das branchs de suporte [release/]?
     # - nome das branchs de suporte [hotfix/]?
     # - nome das branchs de suporte [support/]?
     # - versao da tag prefixada []?
     ```
   - Após isso ele iniciará ja na branch develop, lembrando na main você não irá produzir só na develop, a main será apenas para o push final, deploy. 

### **Fluxo de Trabalho do Gitflow, se ele estiver instalado na sua maquina**


1. **Desenvolvimento de uma Funcionalidade (`feature`)**:
  
     ```bash
     git flow feature start nome-da-feature # ex: feature/add-login
     
     # Ele mostrará um resumo das ações:
     # - nova branch 'feature/add-login' foi criada com base na 'develop'
     # - você agora esta na branch 'feature/add-login'
     # Agora, comece a implementar sua funcionalidade. Quando terminar, use:
     git flow feature finish add-login


     # Trabalhe na task
     # Apos a finalização da criação da sua funcionalidade [sua task]
     git add .
     git commit -m "Adiciona funcionalidade de login"

     git flow feature finish add-login # exclui também a branch do github 

     # Após isso mostrará um resumo das ações:
     # - A branch 'feature/add-login' foi mesclada[merge] em develop
     # - A branch 'feature/add-login' foi deletada localmente
     # - Você agora está na branch develop


     #[OBS] se caso tiver mais pessoas trabalhando nessa funcionalidade e nao quer apagar essa branch, após você terminar seu trabalho, use:
     git flow feature publish add-login 

     # isso faz o push dessa branch para o github, para que a equipe continue trabalhando nela

     #[OBS] enquanto seus amigos seguem trabalhando na funcionalidade voce pode ir para develop e novamente abrir uma nova feature, ou qualquer pessoa da equipe poderia fazer isso

     #[PROXIMA ETAPA: LIBERAR O CÓDIGO PARA A RELEASE, PARA TESTAR NOSSA FEATURE]
     git flow release start [versao] 
     
     # ex: 1.0, entao 
     git flow release start 1.0

     # Após isso mostrará um resumo das ações:
     # - A nova branch 'release/1.0' foi criada com base na 'develop'
     # - você agora esta na branch 'release/1.0'

     # siga as ações
     # - Aumente o número da versão agora.
     # - Comece a incluir correções de última hora na preparação do seu lançamento.
     # - quando terminar, rode:
     git flow release finish [versao]

     #ex:
     git flow release finish '1.0'

     # Apos isso as branchs 'develop' e 'main' serão atualizadas, também será aberto um arquivo para escrevermos uma mensagem para essa tag e depois é só fechar o arquivo.

     # Após isso mostrará um resumo das ações:
     # - A branch 'release/1.0' foi mesclada[merge] na 'main'
     # - o lançamento foi etiquetado '1.0'
     # - A tag '1.0' de lançamento foi incorporada [back-merge] novamente em 'develop'
     # - A branch 'release/1.0' foi deletada localmente 
     # - Você agora está na branch 'develop'


     #[OBS] caso de algum problema [bug] daí tem de criar uma branch hotfix
     git flow hotfix start [versao-posterior]

     #ex: 
     git flow hotfix start 1.1

     # Após isso mostrará um resumo das ações:
     # - nova branch 'hotfix/1.1' foi criada com base na 'main'
     # - você está agora na branch 'hotfix/1.1'

     # siga as ações:
     # - Comece a implementar suas correções urgentes.
     # - Aumente o número da versão agora.
     # - quando terminar, rode:
     git flow hotfix finish [versao]

     # ex: 1.1, entao 
     git flow hotfix finish '1.1'


      #[OBS] se caso tiver mais pessoas trabalhando nessa funcionalidade e nao quer apagar essa branch, após você terminar seu trabalho, use:
     git flow hotfix publish '1.1' 


     # Após uma dessas ações será aberto um arquivo para escrevermos uma mensagem para essa tag e depois é só fechar o arquivo. Isso ocorre, pois estamos criando uma nova tag para nosso projeto


     # Após isso mostrará um resumo das ações:
     # - A branch 'hotfix/1.1' foi mesclada[merge] na 'main'
     # - o lançamento foi etiquetado '1.1'
     # - A tag '1.1' de lançamento foi incorporada [back-merge] novamente em 'develop'
     # - A branch 'release/1.1' foi deletada localmente 
     # - Você agora está na branch 'develop'



     #[OBS: TUDO ISSO ESTA LOCAL!]

     #[PODERIA FAZER ISSO INDIVIDUALMENTE]
     git push origin main 
     git push origin develop

     
     git push --all #fazendo isso na 'develop' ele manda as duas branchs 'main' e 'develop', lembrando que todas as outras branchs criadas são temporarias 
     ```




### **Benefícios do Gitflow**

1. **Organização**:
   - Cada branch tem um propósito claro, facilitando o trabalho em equipe.

2. **Desenvolvimento Paralelo**:
   - Funcionalidades diferentes podem ser desenvolvidas simultaneamente.

3. **Segurança em Produção**:
   - As correções urgentes (hotfix) são separadas das funcionalidades em desenvolvimento.

4. **Histórico Limpo**:
   - O histórico do repositório fica mais organizado e compreensível.

---

### **Quando Usar Gitflow?**
- **Projetos grandes e complexos**: Ideal para equipes com muitos desenvolvedores, onde há lançamentos frequentes e várias funcionalidades sendo desenvolvidas ao mesmo tempo.
- **Menos adequado para projetos pequenos ou rápidos**: Nesses casos, fluxos mais simples, como Trunk-Based Development, podem ser melhores.

<br><br><br><br><br><br><br><br>

# Conventional commits

O **Conventional Commits** é uma especificação que define um conjunto de regras para formatação de mensagens de commit no Git. Seu objetivo é criar um histórico de commits mais explícito e estruturado, facilitando a compreensão das mudanças tanto por humanos quanto por ferramentas automatizadas. 

**Estrutura de uma Mensagem de Commit:**

Uma mensagem de commit seguindo o padrão Conventional Commits possui a seguinte estrutura:

```
<tipo>(<escopo opcional>): <descrição breve>

<corpo opcional>

<footer opcional>
```

**Componentes:**

1. **Tipo (`<tipo>`):** Indica a natureza da mudança. Exemplos comuns incluem:
   - `feat`: introdução de uma nova funcionalidade.
   - `fix`: correção de um bug.
   - `docs`: alterações na documentação.
   - `style`: mudanças que não afetam a lógica do código (ex.: formatação).
   - `refactor`: alterações no código que não corrigem bugs nem adicionam funcionalidades.
   - `test`: adição ou modificação de testes.
   - `chore`: atualizações de tarefas de build ou ferramentas auxiliares.

2. **Escopo (`<escopo>`):** Parte opcional que especifica a área do código afetada (ex.: `component`, `module`).

3. **Descrição (`<descrição>`):** Resumo breve e imperativo da mudança (máximo de 72 caracteres).

4. **Corpo:** Descrição mais detalhada das alterações, caso necessário.

5. **Footer:** Utilizado para informações adicionais, como referências a issues ou notas sobre breaking changes.

**Exemplo de Commit:**

```
feat(auth): adiciona suporte ao login com redes sociais

- implementa login via Facebook e Google
- atualiza a documentação com instruções de configuração

BREAKING CHANGE: altera a interface de autenticação para suportar múltiplos provedores
```

**Benefícios do Uso do Conventional Commits:**

- **Automação:** Facilita a geração automática de changelogs e a determinação de versões semânticas.
- **Consistência:** Promove um padrão uniforme nas mensagens de commit, melhorando a comunicação na equipe.
- **Clareza:** Permite entender rapidamente o propósito de cada commit e seu impacto no projeto.

Para uma explicação mais detalhada e exemplos práticos, você pode consultar o artigo "Conventional Commits Pattern" disponível no Medium. 

Além disso, há um vídeo explicativo que pode auxiliar na compreensão do assunto:

 
<br><br><br><br><br><br><br><br>

# Erro de identidade ao clonar uma repositorio
editar melhor!

Para evitar o erro de identidade ao trabalhar em múltiplos computadores, é necessário garantir que a identidade do Git esteja configurada corretamente em cada máquina. Aqui está o que deveria ser feito para evitar o problema:

---

### **1. Configurar a identidade globalmente em cada computador**
No **primeiro uso** do Git em qualquer computador, configure sua identidade globalmente. Isso assegura que seu nome e e-mail sejam associados a todos os commits feitos naquela máquina:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@exemplo.com"
```

Se você utiliza o mesmo nome e e-mail em todos os repositórios, isso evita erros de identidade.

---

### **2. Utilizar identidades específicas para diferentes projetos (se necessário)**
Caso você use identidades diferentes (por exemplo, pessoal e profissional), configure a identidade **localmente no repositório** logo após cloná-lo:

```bash
git config user.name "Seu Nome Profissional"
git config user.email "email.profissional@empresa.com"
```

Isso garante que aquele repositório tenha uma identidade específica.

---

### **3. Verificar a configuração antes de começar**
Após configurar, confirme a identidade para o repositório em uso:

```bash
git config --list
```

Certifique-se de que os valores de `user.name` e `user.email` estejam corretos.

---

### **4. Configurar o SSH ou autenticação**
Se você usa autenticação SSH para o GitHub, configure as chaves SSH no novo computador para evitar erros de autenticação. Veja como configurar:

1. **Gerar uma nova chave SSH no novo computador:**

   ```bash
   ssh-keygen -t ed25519 -C "seu.email@exemplo.com"
   ```

2. **Adicionar a chave ao GitHub:**
   Copie o conteúdo da chave pública gerada (`~/.ssh/id_ed25519.pub`) e cole-a nas configurações de SSH do GitHub.

3. **Testar a conexão:**

   ```bash
   ssh -T git@github.com
   ```

---

### **Resumo**
Para evitar o erro de identidade:

1. Configure o `user.name` e `user.email` globalmente em cada computador.
2. Use identidades locais no repositório, se necessário.
3. Configure autenticação (SSH ou PAT) para evitar problemas de autenticação.

