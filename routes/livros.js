const express = require('express');
const router = express.Router(); // cria um roteador do Express
const livrosController = require('../controllers/livrosController');

// ===============================
// ROTA PARA LISTAR TODOS OS LIVROS
// ===============================
// Ex: GET http://localhost:3000/livros
router.get('/', livrosController.listarLivros);

// ===============================
// ROTA PARA BUSCAR UM LIVRO PELO ID
// ===============================
// Ex: GET http://localhost:3000/livros/1
router.get('/:id', livrosController.buscarLivroPorId);

// ===============================
// ROTA PARA CADASTRAR UM NOVO LIVRO
// ===============================
// Ex: POST http://localhost:3000/livros
// Body JSON: { "titulo": "Dom Casmurro", "autor": "Machado de Assis", "anoPublicacao": 1899, "descricao": "Romance clássico" }
router.post('/', livrosController.criarLivro);

// ===============================
// ROTA PARA ATUALIZAR UM LIVRO EXISTENTE
// ===============================
// Ex: PUT http://localhost:3000/livros/1
// Body JSON: { "titulo": "Novo título" }
router.put('/:id', livrosController.atualizarLivro);

// ===============================
// ROTA PARA DELETAR UM LIVRO
// ===============================
// Ex: DELETE http://localhost:3000/livros/1
router.delete('/:id', livrosController.deletarLivro);

// Exporta o roteador para ser usado no index.js
module.exports = router;
