
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Método não permitido"
    });
  }

  const statusUrl = process.env.GUTS_STATUS_URL;
  const token = process.env.GUTS_STATUS_TOKEN;

  if (!statusUrl || !token) {
    return res.status(503).json({
      configured: false,
      hasUrl: Boolean(statusUrl),
      hasToken: Boolean(token)
    });
  }

  try {
    const response = await fetch(statusUrl, {
      headers: {
        "x-guts-token": token
      },
      signal: AbortSignal.timeout(8000)
    });

    if (!response.ok) {
      throw new Error("Falha na consulta");
    }

    const data = await response.json();

    return res.status(200).json({
      configured: true,
      online: Boolean(data.online),
      since: data.since ?? null
    });
  } catch {
    return res.status(503).json({
      configured: true,
      error: "Não foi possível consultar o bot"
    });
  }
}
