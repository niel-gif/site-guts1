
// ===== MENU E FUNÇÕES DO GUTS HUB =====

document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector(".top nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });
  }

  // Pesquisa e filtros de comandos
  const search = document.querySelector("#command-search");
  const commandItems = document.querySelectorAll("[data-command]");

  if (search && commandItems.length) {
    search.addEventListener("input", () => {
      const query = search.value.toLowerCase().trim();

      commandItems.forEach(item => {
        item.hidden = !item.textContent.toLowerCase().includes(query);
      });
    });
  }

  // Botões de copiar
  document.querySelectorAll("[data-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const value = button.getAttribute("data-copy");

      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        button.textContent = "Copiado!";
        setTimeout(() => {
          button.textContent = original;
        }, 1500);
      } catch {
        button.textContent = "Não foi possível copiar";
      }
    });
  });

  // ===== STATUS REAL DO GUTS BOT =====

  const container = document.getElementById("guts-status-container");

  // Não executa nas outras páginas
  if (!container) return;

  const style = document.createElement("style");

  style.textContent = `
    .guts-status {
      margin: 28px 0;
      padding: 24px;
      border: 1px solid #2878ff55;
      border-radius: 16px;
      background: #101a2b;
      color: #fff;
    }

    .guts-status h2 {
      margin: 0 0 18px;
      color: #60a5fa;
    }

    .guts-status p {
      margin: 12px 0;
      color: #cbd5e1;
    }

    .guts-status strong {
      color: #fff;
    }

    .guts-indicator {
      font-weight: bold;
      color: #facc15;
    }

    .guts-indicator.online {
      color: #4ade80;
    }

    .guts-indicator.offline {
      color: #f87171;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.className = "guts-status";

  panel.innerHTML = `
    <h2>STATUS DO GUTS BOT</h2>
    <p>Status: <span class="guts-indicator" id="guts-online">VERIFICANDO...</span></p>
    <p id="guts-detail">Consultando o servidor...</p>
    <p>Última atividade: <strong id="guts-since">—</strong></p>
    <p>Verificação automática a cada 30 segundos.</p>
  `;

  container.appendChild(panel);

  const status = panel.querySelector("#guts-online");
  const detail = panel.querySelector("#guts-detail");
  const since = panel.querySelector("#guts-since");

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

    } catch {
      status.textContent = "INDISPONÍVEL";
      status.className = "guts-indicator offline";
      detail.textContent = "Não foi possível consultar a API.";
      since.textContent = "—";
    }
  }

  updateGutsStatus();
  setInterval(updateGutsStatus, 30000);
});
