import * as SQLite from 'expo-sqlite';

// Abre (ou cria) o banco local
const db = SQLite.openDatabaseSync('cadastros.db');

export async function initDB() {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS pessoas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL,
      rg VARCHAR(50) NOT NULL
    );
  `);
};

export async function adicionarPessoa(nome, email, rg) {
  await db.runAsync(
    'INSERT INTO pessoas (nome, email, rg) VALUES (?, ?, ?);',
    [nome, email, rg]
  );
};

export async function listarPessoas() {
  const pessoas = await db.getAllAsync('SELECT * FROM pessoas;');
  return pessoas;
};

export async function deletarPessoa(id) {
  await db.runAsync('DELETE FROM pessoas WHERE id = ?;', [id]);
};
