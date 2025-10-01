// Middleware de tratamento de erros
// Todo erro que for passado para "next(error)" cai aqui

module.exports = (err, req, res, next) => {
  console.error(err.stack); // mostra o erro no console

  // Se o erro tiver código de status, usa ele. Senão, assume 500 (erro interno).
  const status = err.status || 500;

  res.status(status).json({
    mensagem: err.message || 'Erro interno do servidor',
    status: status
  });
};
