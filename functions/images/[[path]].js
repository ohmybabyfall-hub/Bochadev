
export async function onRequest(context) {
  const key = context.params.path;

  const object = await context.env.IMAGES.get(key);

  if (!object) {
    return new Response("Image not found", {
      status: 404
    });
  }

  const headers = new Headers();

  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("Cache-Control", "public, max-age=31536000, immutable");

  return new Response(object.body, {
    headers
  });
}
