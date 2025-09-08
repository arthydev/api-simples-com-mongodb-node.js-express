# API Simples com Node.js, Express e MongoDB

API simples que implementa operações básicas de CRUD (Create, Read, Update, Delete) usando Node.js, Express e MongoDB.

## Tecnologias
- Node.js
- Express
- MongoDB
- Mongoose
- Dotenv

# Instalação


## clonar o projeto
```
git clone https://github.com/arthydev/api-simples-com-mongodb-node.js-express.git
```
```
cd api-simples-com-mongodb-node.js-express
```

## instalar dependências

```
npm install
```

## Crie um arquivo .env na raiz do projeto:

MONGO_URI=mongodb://localhost:27017/meuBanco (Diretório do banco de dados MongoDB)

# Executar

```
npm start
```

Servidor rodará em:

http://localhost:3030

# Rotas

## Criar Venda

POST /vendas
Body JSON:

```
{
  "mes": 1, 
  "valorVendidoVendido": 1000
}
```

## Buscar vendas

GET /vendas

## Atualizar Venda

PUT /vendas/:id
Body JSON:
```
{
  "mes": 2,
  "valorVendidoVendido"; 2000
}
```
## Deletar Venda

DELETE /vendas/:id

# Exemplo com cURL

## Criar
```
curl -X POST http://localhost:3030/vendas \
-H "Content-Type: application/json" \
-d '{"mes":1,"valorVendido":1000}'
```

# buscar
```
curl http://localhost:3030/vendas/<ID>
```

# atualizar
```
curl -X PUT http://localhost:3030/vendas/<ID> \
-H "Content-Type: application/json" \
-d '{"mes":1,"valorVendido":1000}'
```
# deletar
```
curl -X DELETE http://localhost:3030/vendas/<ID>
```

