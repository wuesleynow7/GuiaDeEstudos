# Nesse arquivo temos que passar as depencencias que vamos usar na nossa aplicação

# Use a imagem base Node.js mais leve
# From é para especificar qual a imagem voce vai usar [linux,mac] e plataforma [node,python]
FROM node:alpine

# Copiar os arquivos da aplicação para o diretório /app dentro do contêiner
# Isso copia todo o conteúdo do diretório local (testando_docker), onde estão o Dockerfile e o app.js, para o diretório /app dentro do contêiner.

COPY . /app 
# COPY/ADD copia todos os arquivos que fazem parte da aplicacao ou adicionar dentro da imagem, entao é aqui onde enviamos todas os arquivos para nossas imagens 
# podemos copiar arquivos separados ou varios arquivos 
# ADD adiciona arquivos externos a aplicação e até .zip
# se for uma cópia simples usamos o COPY, se for uma copia de um website ou zip, usamos ADD
# Define o diretório de trabalho para /app no contêiner, garantindo que todos os comandos subsequentes rodem nesse diretório.
# quer dizer trabalhe no diretorio especificado

WORKDIR /app

# Comando para rodar a aplicação
# Esse é o comando que será executado quando o contêiner iniciar, rodando o app.js com Node.js.
CMD ["node", "app.js"]

# ENV sao as configurações do ambiente (o que precisamos para rodar essa aplicação)
# EXPOSE é responsavel por colocar essa porta localhost 
# USER usuario que ira executar a aplicação