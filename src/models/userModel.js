// Simulação de persistência de dados em memória (Array)
let users = [
    {
        id: 1,
        name: "Ana Silva",
        email: "ana.silva@startup.com"
    },
    {
        id: 2,
        name: "Carlos Souza",
        email: "carlos.souza@startup.com"
    }
];

// Variável de controle para gerar IDs incrementais únicos
let nextId = 3;

module.exports = {
    users,
    getNextId: () => nextId++
};