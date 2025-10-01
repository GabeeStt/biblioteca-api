const { Sequelize } = require('sequelize'); //const padrao sequelize - permite interagir com bancos de dados relacionais

// Cria uma instância do Sequelize conectando ao SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite', //significa que o Sequelize vai se comunicar com um banco SQLite.
    storage: './biblioteca.sqlite'  // nome do arquivo do banco
});

//Teste a conexao
(async() =>{
    try{ //tenta
        await sequelize.authenticate(); //tenta autentificar
        console.log('Coneção com o banco de dados estabelecida'); //deu certo
    } catch (error){ //deu errado
        console.log('Erro ao conectar com o banco de dados', error);
    }
})();

module.exports = sequelize; //exportar a instância do Sequelize
