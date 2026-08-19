const { users, getNextId } = require('../models/userModel');

// 1. Rota de Listagem Geral de Usuários (GET)
// Retorna a coleção completa de usuários em formato JSON com o status 200 OK
const getAllUsers = (req, res) => {
    return res.status(200).json(users);
};

// Rota de Cadastro de Novo Usuário (POST) com validações e padronização JSON
const createUser = (req, res) => {
    const { name, email } = req.body;

    // Validação de entrada: Verifica se os campos obrigatórios foram fornecidos
    if (!name || typeof name !== 'string' || name.trim() === "") {
        return res.status(400).json({
            success: false,
            error: "Bad Request",
            message: "O campo 'name' é obrigatório e deve ser uma string válida."
        });
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
        return res.status(400).json({
            success: false,
            error: "Bad Request",
            message: "O campo 'email' é obrigatório e deve conter um formato válido."
        });
    }

    const newUser = {
        id: getNextId(),
        name: name.trim(),
        email: email.trim()
    };

    users.push(newUser);

    // Resposta padronizada de sucesso (Envelope JSON)
    return res.status(201).json({
        success: true,
        message: "Usuário cadastrado com sucesso.",
        data: newUser
    });
};


// 3. Rota de Busca Específica por ID (GET)
// Localiza um usuário pelo identificador na URL. Retorna 404 se o registro não existir.
const getUserById = (req, res) => {
    const userId = parseInt(req.params.id);
    
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).json({ 
            error: "Usuário não encontrado." 
        });
    }

    return res.status(200).json(user);
};

module.exports = {
    getAllUsers,
    createUser,
    getUserById
};


// 4. Rota de Atualização de Usuário (PUT)
// Localiza o usuário por ID e atualiza seus dados com base no corpo da requisição. Retorna 404 se não existir.
const updateUser = (req, res) => {
    const userId = parseInt(req.params.id);
    const { name, email } = req.body;

    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ 
            error: "Usuário não encontrado para atualização." 
        });
    }

    if (!name || !email) {
        return res.status(400).json({ error: "Nome e e-mail são obrigatórios para a atualização." });
    }

    // Atualiza os dados do registro mantendo o ID original
    users[userIndex] = {
        id: userId,
        name,
        email
    };

    return res.status(200).json({
        message: "Usuário atualizado com sucesso.",
        user: users[userIndex]
    });
};

// 5. Rota de Remoção de Usuário (DELETE)
// Localiza o índice do usuário por ID e o remove da estrutura em memória. Retorna 404 se não existir.
const deleteUser = (req, res) => {
    const userId = parseInt(req.params.id);
    
    const userIndex = users.findIndex(u => u.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({ 
            error: "Usuário não encontrado para exclusão." 
        });
    }

    // Remove o elemento do array utilizando o índice encontrado
    users.splice(userIndex, 1);

    return res.status(200).json({
        message: "Usuário removido com sucesso."
    });
};

module.exports = {
    getAllUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};