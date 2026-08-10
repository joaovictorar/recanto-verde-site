// Menu mobile
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Fecha o menu ao clicar em um link (mobile)
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Formulário de consulta via WhatsApp
const bookingForm = document.getElementById("bookingForm");
const formError = document.getElementById("formError");
const WHATSAPP_NUMBER = "5533984233922";

function formatDateBR(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

function showError(message) {
  if (formError) {
    formError.textContent = message;
  }
}

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showError("");

    const nome = document.getElementById("nome").value.trim();
    const hospedes = document.getElementById("hospedes").value.trim();
    const entrada = document.getElementById("entrada").value;
    const saida = document.getElementById("saida").value;

    // Validações básicas
    if (!nome || !hospedes || !entrada || !saida) {
      showError("Por favor, preencha todos os campos.");
      return;
    }

    if (Number(hospedes) < 1) {
      showError("Informe pelo menos 1 hóspede.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const entradaDate = new Date(entrada + "T00:00:00");
    const saidaDate = new Date(saida + "T00:00:00");

    if (entradaDate < today) {
      showError("A data de entrada não pode ser no passado.");
      return;
    }

    if (saidaDate <= entradaDate) {
      showError("A data de saída deve ser depois da data de entrada.");
      return;
    }

    // Limita o tamanho do nome para evitar mensagens muito longas
    const nomeSeguro = nome.slice(0, 80);

    const mensagem =
      `Olá! Gostaria de consultar disponibilidade na Pousada Recanto Verde.\n` +
      `Nome: ${nomeSeguro}\n` +
      `Hóspedes: ${hospedes}\n` +
      `Entrada: ${formatDateBR(entrada)}\n` +
      `Saída: ${formatDateBR(saida)}`;

    // encodeURIComponent evita que o texto quebre a URL do WhatsApp
    // ou injete parâmetros/links não intencionais na mensagem
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}