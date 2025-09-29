1. Finalidade do exercício

Implementar um proxy interno, utilizando padrões de
projeto GOF, para consumir a API (https://score.hsborges.dev)
Tendo como principais objetivos:
- Respeitar o rate limit externo (1 requisição por segundo).
- Evitar penalidades aplicadas pela API ao exceder o limite.
- Gerenciar picos de requisições internas usando uma fila interna.
- Reduzir latência média utilizando cache para respostas recentes.
- Fornecer métricas e health check para monitoramento do serviço.

2. Como rodar a aplicação

Pré requisitos:
- node.js (versão 18 ou superior) e npm

Passos para executar:
- Clonar o repositório
- Instalar as depêndencias
  - axios: usada para enviar req a API externa
  - dotenv: usado para carregar client_id e a porta no .env
  - express: framework web para facilitar o código
- Configurar o /src/config/.env
  - CLIENT_ID: teste123
  - PORT=3000
- Iniciar o servidor (node src/server.js)
- Acessar a aplicação no navegador

3. Tecnologias usadas

- Node.js (axios, express, dotenv)
- HTML estático e js

4. Arquitetura do projeto

.
├── package.json
├── package-lock.json
├── public
│   ├── index.html
│   └── js
│       └── main.js
├── README.md
└── src
    ├── config
    ├── routes
    │   ├── health.js
    │   ├── metrics.js
    │   └── proxy.js
    ├── server.js
    └── services
        ├── CacheService.js
        └── ProxyService.js

- package.json: Lista todas as dependências do projeto (axios, express, dotenv) e scripts de execução
- public/index.html: front-end simples da aplicação que apresenta cpf consultado
- public/js/main.js: javascript simples para o front-end (atualizar com base na consulta)
- README.md: documentação do projeto
- src/config: guardar um arquivo .env com porta e client_id definido
- src/routes/health.js: rota /health que retorna status do serviço
- src/routes/metrics.js: rota /metric que retorna métricas do proxy
- src/routes/proxy.js: rota que recebe o cpf e envia para o proxyservice buscar resposta
- src/server.js: arquivo principal backend (configura servidor express)
- src/services/ProxyService.js: implementa o Proxy Pattern: gerencia fila, cache, rate limit e chamadas à API externa,
controla métricas e garante que apenas 1 requisição por segundo seja enviada ao upstream, é exportado como Singleton
- src/services/CacheService.js: serviço responsável por armazenar respostas recentes da API externa

5. Padrões de projetos utilizados

Proxy: Intermediar o acesso entre o usuário e a API externa, sem o proxy
o cliente seria obrigado a acessar a API, que provavelmente iria violar
o tempo de espera limite e gerar penalidades.

Singleton: Garante uma única instância compartilhando fila, cache e métrica.
Fila precisa ser "universalmente" compartilhada entre todos os clientes internos,
cache tem que ser consistente, caso contrário diferentes instâncias poderiam
armazenar dados duplicados ou desatualizados e métricas devem refletir o
compartamento global.