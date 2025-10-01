// Importamos o modelo Livro, que representa a tabela no banco
const Livro = require('../models/Livro');

// ===============================
// LISTAR TODOS OS LIVROS
// ===============================
const listarLivros = async (req, res, next) => {
  try {
    const livros = await Livro.findAll(); // busca todos os livros no banco
    res.status(200).json(livros); // retorna como JSON
  } catch (error) {
    next(error); // se der erro, passa para o middleware de erro
  }
};

// ===============================
// BUSCAR UM LIVRO PELO ID
// ===============================
const buscarLivroPorId = async (req, res, next) => {
  try {
    const { id } = req.params; // pega o id da URL
    const livro = await Livro.findByPk(id); // busca pelo ID (Primary Key)
    
    if (!livro) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' });
    }
    
    res.status(200).json(livro);
  } catch (error) {
    next(error);
  }
};

// ===============================
// CADASTRAR UM NOVO LIVRO
// ===============================
const criarLivro = async (req, res, next) => {
  try {
    const { titulo, autor, anoPublicacao, descricao } = req.body;

    // validação simples dos campos obrigatórios
    if (!titulo || !autor || !anoPublicacao) {
      return res.status(400).json({ mensagem: 'Título, autor e ano de publicação são obrigatórios' });
    }

    const novoLivro = await Livro.create({
      titulo,
      autor,
      anoPublicacao,
      descricao
    });

    res.status(201).json(novoLivro); // retorna o livro criado com status 201
  } catch (error) {
    next(error);
  }
};

// ===============================
// ATUALIZAR UM LIVRO EXISTENTE
// ===============================
const atualizarLivro = async (req, res, next) => {
  try {
    const { id } = req.params; // pega o id da URL
    const { titulo, autor, anoPublicacao, descricao } = req.body;

    const livro = await Livro.findByPk(id);
    if (!livro) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' });
    }

    // Atualiza os campos
    livro.titulo = titulo || livro.titulo;
    livro.autor = autor || livro.autor;
    livro.anoPublicacao = anoPublicacao || livro.anoPublicacao;
    livro.descricao = descricao || livro.descricao;

    await livro.save(); // salva no banco
    res.status(200).json(livro);
  } catch (error) {
    next(error);
  }
};

// ===============================
// REMOVER UM LIVRO
// ===============================
const deletarLivro = async (req, res, next) => {
  try {
    const { id } = req.params;
    const livro = await Livro.findByPk(id);

    if (!livro) {
      return res.status(404).json({ mensagem: 'Livro não encontrado' });
    }

    await livro.destroy(); // deleta do banco
    res.status(204).send(); // 204 = sucesso sem conteúdo
  } catch (error) {
    next(error);
  }
};

// Exporta todas as funções para usar nas rotas
module.exports = {
  listarLivros,
  buscarLivroPorId,
  criarLivro,
  atualizarLivro,
  deletarLivro
};
