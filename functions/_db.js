// Contadores por dia e tipo de evento, sem nenhum dado pessoal. A tabela é criada sozinha.
export const criarTabela = (db) =>
  db.prepare(
    "CREATE TABLE IF NOT EXISTS eventos (dia TEXT NOT NULL, tipo TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, tipo))"
  ).run();
