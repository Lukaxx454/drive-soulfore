const mysql = require('mysql2/promise');
require('dotenv').config();

const config = {
    host:     process.env.DB_HOST     || 'localhost',
    port:     process.env.DB_PORT     || 3306,
    database: process.env.DB_DATABASE || 'SoulforeDB',
    user:     process.env.DB_USER     || 'aluno',
    password: process.env.DB_PASSWORD || 'aluno',
    waitForConnections: true,
    connectionLimit:    10,
    queueLimit:         0
};

let pool = null;

function getPool() {
    if (!pool) {
        pool = mysql.createPool(config);
    }
    return pool;
}

async function getConnection() {
    try {
        const connection = await getPool().getConnection();
        console.log('✅ Conectado ao MySQL - SoulforeDB');
        return connection;
    } catch (err) {
        console.error('❌ Erro ao conectar ao banco:', err.message);
        throw err;
    }
}

module.exports = { getConnection, getPool };
