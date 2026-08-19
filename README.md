# API Connect - MVP Back-end

API REST desenvolvida em Node.js com Express para o gerenciamento de usuários de um Produto Mínimo Viável (MVP) de startup. O projeto conta com persistência em memória, validação rigorosa de dados de entrada, tratamento de exceções e padronização de respostas JSON baseadas na semântica HTTP.

## 🚀 Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript server-side.
- **Express.js**: Framework minimalista para construção de rotas e APIs web.
- **Nodemon**: Ferramenta de desenvolvimento para reinicialização automática do servidor.

## 🛠️ Como Executar o Projeto Localmente

Certifique-se de ter o **Node.js** instalado em sua máquina.

Clone o repositório ou baixe os arquivos compactados:

```bash
git clone https://github.com/lrb7dev/api-connect-luan-rabelo.git
```

Navegue até a pasta raiz do projeto:

Bash
cd api-connect-luan-rabelo
Instale as dependências locais:

Bash
npm install
Inicie o servidor em modo de desenvolvimento:

Bash
npm run dev
O servidor estará ativo em http://localhost:3000.

============


Método,Rota,Descrição,Status de Sucesso
GET,/users,Retorna a lista completa de usuários,200 OK
POST,/users,Cadastra um novo usuário (Requer nome e e-mail),201 Created
GET,/users/:id,Busca um usuário específico pelo ID,200 OK
PUT,/users/:id,Atualiza os dados de um usuário existente,200 OK
DELETE,/users/:id,Remove um usuário da base de dados,200 OK (ou 204)

============

Exemplo de Payload para Cadastro (POST /users)
JSON
{
  "name": "Mariana Costa",
  "email": "mariana.costa@startup.com"
}
