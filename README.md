express-ejs-crud-app

Uma aplicação Node.js utilizando Express, EJS e Mongoose para praticar conceitos de CRUD (Create, Read, Update, Delete), renderização de páginas com templates e organização de projeto em camadas.

🚀 Tecnologias

Node.js

Express

MongoDB

Mongoose

EJS

📂 Estrutura do Projeto
├── modules/              # Exemplos e testes com módulos nativos
│   ├── express.js
│   ├── fs.js
│   ├── http.js
│   ├── path.js
│   └── test/
│       └── test.txt
│
├── src/
│   ├── database/
│   │   └── connect.js     # Conexão com o MongoDB
│   ├── models/
│   │   └── user.model.js  # Modelo de usuário
│   └── views/
│       ├── partials/      # Partes reutilizáveis (head, navbar)
│       │   ├── head.ejs
│       │   └── navbar.ejs
│       └── index.ejs      # Página principal
│
├── .env                   # Variáveis de ambiente (ex: credenciais do MongoDB)
├── server.js              # Ponto de entrada do servidor
├── package.json
└── README.md

⚙️ Configuração e Uso

Clone o repositório:

git clone https://github.com/seu-usuario/express-ejs-crud-app.git


Entre na pasta:

cd express-ejs-crud-app


Instale as dependências:

npm install


Configure o arquivo .env com suas variáveis, por exemplo:

MONGODB_USERNAME=seu_usuario
MONGODB_PASSWORD=sua_senha
PORT=8080


Inicie o servidor:

npm run dev


Acesse no navegador:

http://localhost:8080

✨ Funcionalidades

Rota para cadastro e listagem de usuários.

Templates dinâmicos com EJS.

Partials (head.ejs, navbar.ejs) para evitar duplicação de código.

Integração com MongoDB usando Mongoose.

Estrutura modular para facilitar manutenção.

📜 Licença

Este projeto é de uso livre para estudos.
