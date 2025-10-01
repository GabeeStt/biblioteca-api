const { DataTypes } = require('sequelize'); //chama o sequelize
const sequelize = require('../config/database'); //chama a database da pasta config

//cria um modelo no Sequelize

const livro = sequelize.define('livro', {
    titulo:{
        type: DataTypes.STRING,
        allowNull: false //campo obrigatório (não pode ser nulo)
    },
    autor:{
        type: DataTypes.STRING,
        allowNull: false
    },
    anoPublicacao:{
        type: DataTypes.INTEGER,
        allowNull: false,
        validate:{
            min: 1 //nao pode ser zero ou negativo
        }
    },
    descricao:{
        type: DataTypes.STRING,
        allowNull: true
    },

 tableName: 'livros' // nome da tabela no banco

    });

    module.exports= livro;