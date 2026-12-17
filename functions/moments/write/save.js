import { verifyAccess } from "../../../lib/verify-access.js";

export async function onRequestPost({ request, env }) {
  const origin = new URL(request.url).origin;
  if (request.headers.get("Origin") !== origin) {
    return new Response("请从本站写作面板提交", { status: 403 });
  }

  try {
    if (!(await verifyAccess(request, env))) {
      return new Response("请先登录", { status: 401 });
    }
  } catch {
    return new Response("登录验证未通过，请刷新发布页后重试", { status: 403 });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return new Response("提交的数据格式有误", { status: 400 });
  }

  const body = typeof data?.body === "string" ? data.body.trim() : "";
  if (!body || typeof data.is_public !== "boolean") {
    return new Response("请填写正文并选择发布或存为草稿", { status: 400 });
  }

  await env.MOMENTS_DB.prepare(
    "INSERT INTO moments (body, is_public) VALUES (?, ?)"
  ).bind(body, data.is_public ? 1 : 0).run();

  return Response.json({ saved: true }, { status: 201 });
}