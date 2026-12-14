import { criarTabela } from "../_db.js";

// GET /api/stats  (cabeçalho Authorization: Bearer <STATS_TOKEN>)
// Todos os contadores por dia e tipo. Usado pelo painel.html.
export async function onRequestGet({ request, env }) {
  const token = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  if (!env.STATS_TOKEN || token !== env.STATS_TOKEN) return new Response("Não autorizado", { status: 401 });

  if (!env.DB) return new Response("Banco não ligado", { status: 503 });
  await criarTabela(env.DB);
  const { results } = await env.DB.prepare("SELECT dia, tipo, n FROM eventos ORDER BY dia DESC, tipo").all();
  return Response.json({ linhas: results }, { headers: { "Cache-Control": "no-store" } });
}
