import { criarTabela } from "../_db.js";

// POST /api/evento  { "tipo": "download" }
// Soma 1 no contador do dia (horário de Brasília). Só aceita os tipos da lista.
const TIPO_OK = /^(download|compartilhado|apoio_aberto|agora_nao|chave_copiada|pix_copiado_(\d{1,3}|outro))$/;

export async function onRequestPost({ request, env }) {
  let tipo = "";
  try { ({ tipo } = await request.json()); } catch {}
  if (typeof tipo !== "string" || !TIPO_OK.test(tipo)) return new Response(null, { status: 400 });

  if (!env.DB) return new Response(null, { status: 204 }); // banco ainda não ligado
  await criarTabela(env.DB);
  const dia = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  await env.DB.prepare(
    "INSERT INTO eventos (dia, tipo, n) VALUES (?1, ?2, 1) ON CONFLICT(dia, tipo) DO UPDATE SET n = n + 1"
  ).bind(dia, tipo).run();

  return new Response(null, { status: 204 });
}
