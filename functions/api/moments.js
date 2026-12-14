export async function onRequestGet(context) {
  const { results } = await context.env.MOMENTS_DB.prepare(`
    SELECT id, body, created_at
    FROM moments
    WHERE is_public = 1
    ORDER BY id DESC
    LIMIT 20
  `).all();

  return Response.json(
    { moments: results },
    { headers: { "Cache-Control": "no-store" } }
  );
}