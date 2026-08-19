const express = require('express');
const { getAllUsers, createUser, getUserById, updateUser, deleteUser } = require('./controllers/userController');

const app = express();
const PORT = 3000;

// Middleware para o Express entender dados em formato JSON no corpo da requisição
app.use(express.json());

// Configuração das rotas da API (É aqui que o /users entra!)
app.get('/users', getAllUsers);
app.post('/users', createUser);
app.get('/users/:id', getUserById);
app.put('/users/:id', updateUser);
app.delete('/users/:id', deleteUser);

// Rota raiz opcional para testar se o servidor está online
app.get('/', (req, res) => {
    return res.status(200).json({ message: "API Connect está operacional!" });
});

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});