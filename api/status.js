
export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      error: "Método não permitido"
    });
  }

  const statusUrl = process.env.GUTS_STATUS_URL;

  if (!statusUrl) {
    return res.status(503).json({
      configured: false,
      error: "Integração de status não configurada"
    });
  }

  try {
    const response = await fetch(statusUrl, {
      signal: AbortSignal.timeout(5000)
    });

    if (!response.ok) {
      throw new Error("Falha ao consultar o bot");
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
      error: "Não foi possível consultar o status"
    });
  }
}
