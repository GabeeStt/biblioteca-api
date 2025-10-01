const express = require('express');
const app = express();

const livrosRoutes = require('./routes/livros.js');
const errorHandler = require('./middlewares/errorHandler.js'); 

app.use(express.json()); // para receber JSON
app.use('/livros', livrosRoutes); // rotas de livros
app.use(errorHandler); // middleware de erro

const Livro = require('./models/Livro.js');

// Sincroniza os modelos com o banco
Livro.sync(); // cria a tabela se não existir

//-------------------------------------//
const PORT = 3000; 
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
