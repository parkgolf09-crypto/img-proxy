export function onRequest() {
  return new Response("FUNCTIONS-OK", {headers:{"Content-Type":"text/plain"}});
}
