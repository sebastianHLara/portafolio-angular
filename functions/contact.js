export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const data = await request.json();

    const nombre = (data.nombre || '').trim();
    const correo = (data.correo || '').trim();
    const mensaje = (data.mensaje || '').trim();

    if (!nombre || !correo || !mensaje) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Todos los campos son obligatorios.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    await env.DB.prepare(
      'INSERT INTO mensajes (nombre, correo, mensaje) VALUES (?, ?, ?)'
    )
      .bind(nombre, correo, mensaje)
      .run();

    return new Response(
      JSON.stringify({ ok: true, message: 'Mensaje guardado correctamente.' }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Error al guardar el mensaje.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}