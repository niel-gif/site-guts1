// ===== STATUS REAL DO GUTS BOT =====

(() => {
  const style = document.createElement("style");

  style.textContent = `
    .guts-status {
      margin: 24px 0;
      padding: 22px;
      border: 1px solid #2878ff55;
      border-radius: 16px;
      background: #101a2b;
      color: #fff;
    }

    .guts-status h2 {
      margin-top: 0;
      color: #60a5fa;
    }

    .guts-status p {
      margin: 10px 0;
      color: #cbd5e1;
    }

    .guts-status strong {
      color: #fff;
    }

    .guts-status .guts-indicator {
      font-weight: bold;
      color: #facc15;
    }

    .guts-status .guts-indicator.online {
      color: #4ade80;
    }

    .guts-status .guts-indicator.offline {
      color: #f87171;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.className = "guts-status";

  panel.innerHTML = `
    <h2>GUTS BOT</h2>
    <p>Status: <span class="guts-indicator" id="guts-online">Verificando...</span></p>
    <p id="guts-detail">Consultando o servidor...</p>
    <p>Última atividade: <strong id="guts-since">—</strong></p>
    <p id="guts-updated">Atualização automática a cada 30 segundos.</p>
  `;

  const main = document.querySelector("main") || document.body;
  main.appendChild(panel);

  const status = document.getElementById("guts-online");
  const detail = document.getElementById("guts-detail");
  const since = document.getElementById("guts-since");

  async function updateGutsStatus() {
    try {
      const response = await fetch("/api/status", {
        cache: "no-store"
      });

      const data = await response.json();

      if (!response.ok || !data.configured) {
        throw new Error("API indisponível");
      }

      if (data.online) {
        status.textContent = "ONLINE";
        status.className = "guts-indicator online";
        detail.textContent = "Guts está conectado ao servidor.";
      } else {
        status.textContent = "OFFLINE";
        status.className = "guts-indicator offline";
        detail.textContent = "O servidor do Guts não está respondendo.";
      }

      since.textContent = data.since
        ? new Date(data.since).toLocaleString("pt-BR")
        : "Não informado";

    } catch (error) {
      status.textContent = "INDISPONÍVEL";
      status.className = "guts-indicator offline";
      detail.textContent = "Não foi possível consultar a API.";
      since.textContent = "—";
    }
  }

  updateGutsStatus();
  setInterval(updateGutsStatus, 30000);
})();