/** 生产环境在 Vercel 中配置为公网后端根 URL（无末尾斜杠），本地开发留空走 Vite 代理 */
const base = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

export function apiUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (!base) return p;
  return `${base}${p}`;
}
