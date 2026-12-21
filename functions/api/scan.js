export async function onRequestPost({ request, env }) {
  try {
    const datos = await request.json();

    if (!datos.codigo) {
      return Response.json({
        autorizado: false,
        mensaje: "No se recibió el código QR."
      }, { status: 400 });
    }

    if (!env.API_TOKEN || !env.APPS_SCRIPT_URL) {
      throw new Error("Falta configurar la conexión segura.");
    }

    const respuesta = await fetch(env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        token: env.API_TOKEN,
        codigo: datos.codigo
      })
    });

    const resultado = await respuesta.json();

    return Response.json(resultado);

  } catch (error) {
    return Response.json({
      autorizado: false,
      mensaje: "Error de conexión: " + error.message
    }, { status: 500 });
  }
}
