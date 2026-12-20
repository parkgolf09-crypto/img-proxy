// GitHub Pages Functions — 이미지 프록시 (mafengwo CDN IP 차단 우회)
// 사용: https://<user>.github.io/img-proxy/img?u=<urlencoded 이미지URL>&k=<KEY>
const SECRET = "7c64e6c30cfd1ed80167e7d32ca1c97e";
const UA = {"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36","Referer":"https://www.mafengwo.cn/","Accept":"image/avif,image/webp,image/*,*/*;q=0.8"};
export async function onRequestGet(context) {
  const q = new URL(context.request.url).searchParams;
  if (q.get("k") !== SECRET) return new Response("forbidden", {status:403});
  const target = q.get("u");
  if (!target || !/^https:\/\/[A-Za-z0-9._~:/?#\[\]@!$&'()*+,;=%-]+$/.test(target))
    return new Response("bad url", {status:400});
  try {
    const r = await fetch(target, {headers: UA, redirect: "follow"});
    if (!r.ok) return new Response("upstream " + r.status, {status:502});
    const ct = r.headers.get("content-type") || "application/octet-stream";
    if (!ct.startsWith("image/")) return new Response("not image: " + ct, {status:415});
    return new Response(r.body, {headers: {"Content-Type": ct, "Cache-Control": "public, max-age=604800"}});
  } catch (e) {
    return new Response("fetch fail: " + e, {status:502});
  }
}
