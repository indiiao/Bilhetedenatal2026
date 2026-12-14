import { criarTabela } from "../_db.js";

// GET /api/total  ->  { "downloads": 1234 }
// Público: só o total de cartões baixados, usado no "Já são X cartões baixados".
export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ downloads: 0 });
  await criarTabela(env.DB);
  const row = await env.DB.prepare("SELECT COALESCE(SUM(n), 0) AS t FROM eventos WHERE tipo = 'download'").first();
  return Response.json({ downloads: row ? row.t : 0 }, { headers: { "Cache-Control": "public, max-age=60" } });
}
