/**
 * =============================================
 * LETÍCIA IMPORTS – script.js
 * Funções: WhatsApp, Pedidos, Navbar, Animações
 * =============================================
 */

// =============================================
// CONFIGURAÇÃO – Altere o número aqui
// =============================================
const WHATSAPP_NUMBER = "5511999999999"; // Formato: 55 + DDD + número (sem espaços ou traços)

// =============================================
// NAVBAR: comportamento ao rolar a página
// =============================================
window.addEventListener("scroll", function () {
  const navbar = document.getElementById("mainNavbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// =============================================
// ROLAGEM SUAVE para links âncora do menu
// =============================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();

      // Fecha o menu mobile se estiver aberto
      const navMenu = document.getElementById("navMenu");
      const bsCollapse = bootstrap.Collapse.getInstance(navMenu);
      if (bsCollapse) bsCollapse.hide();

      // Calcula o offset da navbar
      const navbarHeight = document.getElementById("mainNavbar").offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// =============================================
// ANIMAÇÃO DE ENTRADA – Fade Up ao rolar
// =============================================
function initFadeAnimations() {
  const elements = document.querySelectorAll(
    ".produto-card, .beneficio-card, .depo-card, .contato-info, .contato-form-wrapper, .pedido-form-wrapper, .sobre-visual, .sobre-badge"
  );

  elements.forEach((el) => el.classList.add("fade-up"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, i * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

// =============================================
// WHATSAPP – Função central de abertura
// =============================================
/**
 * Abre o WhatsApp com a mensagem fornecida.
 * @param {string} mensagem - Texto da mensagem já formatado
 */
function abrirWhatsApp(mensagem) {
  const mensagemCodificada = encodeURIComponent(mensagem);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensagemCodificada}`;
  window.open(url, "_blank");
}

// =============================================
// PEDIDO RÁPIDO – Botão nos cards de produtos
// =============================================
/**
 * Abre o WhatsApp com pedido direto de um produto do card.
 * @param {string} nomeProduto - Nome do produto
 * @param {string} preco - Preço formatado
 */
function pedirProduto(nomeProduto, preco) {
  const mensagem =
    `Olá! Quero fazer um pedido na Letícia Imports 💗\n\n` +
    `📦 Produto: ${nomeProduto}\n` +
    `💰 Preço: ${preco}\n\n` +
    `Poderia me passar mais detalhes e confirmar a disponibilidade? 💕`;

  abrirWhatsApp(mensagem);
}

// =============================================
// FORMULÁRIO DE CONTATO – Enviar pelo WhatsApp
// =============================================
function enviarContatoWhatsApp() {
  const nome = document.getElementById("contNome").value.trim();
  const email = document.getElementById("contEmail").value.trim();
  const telefone = document.getElementById("contTelefone").value.trim();
  const mensagemTexto = document.getElementById("contMensagem").value.trim();

  // Validação simples
  if (!nome) {
    mostrarAlerta("Por favor, informe seu nome. 💗", "contNome");
    return;
  }
  if (!mensagemTexto) {
    mostrarAlerta("Por favor, escreva sua mensagem. 💗", "contMensagem");
    return;
  }

  const mensagem =
    `Olá, Letícia! 💗\n\n` +
    `Meu nome é ${nome} e estou entrando em contato pelo site.\n\n` +
    (email ? `📧 E-mail: ${email}\n` : "") +
    (telefone ? `📱 Telefone: ${telefone}\n` : "") +
    `\n💬 Mensagem:\n${mensagemTexto}`;

  abrirWhatsApp(mensagem);
}

// =============================================
// FORMULÁRIO DE PEDIDO – Enviar pelo WhatsApp
// =============================================
function enviarPedidoWhatsApp() {
  // Captura dos campos
  const nome = document.getElementById("pedNome").value.trim();
  const produto = document.getElementById("pedProduto").value.trim();
  const qtd = document.getElementById("pedQtd").value.trim();
  const variacao = document.getElementById("pedVariacao").value.trim();
  const endereco = document.getElementById("pedEndereco").value.trim();
  const pagamento = document.getElementById("pedPagamento").value.trim();
  const obs = document.getElementById("pedObs").value.trim();

  // Validações
  if (!nome) {
    mostrarAlerta("Informe seu nome para continuar. 💗", "pedNome");
    return;
  }
  if (!produto) {
    mostrarAlerta("Selecione um produto. 💗", "pedProduto");
    return;
  }
  if (!qtd || parseInt(qtd) < 1) {
    mostrarAlerta("Informe a quantidade. 💗", "pedQtd");
    return;
  }
  if (!endereco) {
    mostrarAlerta("Informe o endereço completo. 💗", "pedEndereco");
    return;
  }
  if (!pagamento) {
    mostrarAlerta("Selecione a forma de pagamento. 💗", "pedPagamento");
    return;
  }

  // Monta a mensagem no formato PRD
  const mensagem =
    `Olá! Quero fazer um pedido na Letícia Imports 💗\n\n` +
    `👤 Nome: ${nome}\n` +
    `📦 Produto: ${produto}\n` +
    `🔢 Quantidade: ${qtd}\n` +
    `🎨 Variação: ${variacao || "Sem variação especificada"}\n` +
    `📍 Endereço: ${endereco}\n` +
    `💳 Pagamento: ${pagamento}\n` +
    `📝 Observações: ${obs || "Nenhuma"}\n\n` +
    `Me confirme a disponibilidade, por favor! 💕`;

  abrirWhatsApp(mensagem);
}

// =============================================
// UTILITÁRIO – Alertas inline e highlight
// =============================================
/**
 * Destaca o campo com erro e exibe um alerta amigável.
 * @param {string} mensagem - Texto do alerta
 * @param {string} campoId - ID do campo com problema
 */
function mostrarAlerta(mensagem, campoId) {
  // Remove alertas anteriores
  document.querySelectorAll(".alerta-leticia").forEach((a) => a.remove());

  const campo = document.getElementById(campoId);
  if (!campo) return;

  // Estilo de erro no campo
  campo.style.borderColor = "var(--rosa-500)";
  campo.style.boxShadow = "0 0 0 3px rgba(233,30,140,0.15)";
  campo.focus();

  // Cria o elemento de alerta
  const alerta = document.createElement("div");
  alerta.className = "alerta-leticia";
  alerta.style.cssText = `
    background: linear-gradient(135deg, #fff0f6, #fce4ec);
    border: 1.5px solid var(--rosa-300);
    border-radius: 10px;
    padding: 10px 16px;
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--rosa-700);
    margin-top: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
  `;
  alerta.innerHTML = `<i class="bi bi-exclamation-circle-fill" style="color:var(--rosa-500)"></i> ${mensagem}`;

  campo.parentNode.appendChild(alerta);

  // Remove o destaque após 3 segundos
  setTimeout(() => {
    campo.style.borderColor = "";
    campo.style.boxShadow = "";
    alerta.style.opacity = "0";
    alerta.style.transition = "opacity 0.5s";
    setTimeout(() => alerta.remove(), 500);
  }, 3000);
}

// =============================================
// PREENCHER PRODUTO NO FORMULÁRIO DE PEDIDOS
// (chamado ao clicar "Fazer Pedido" nos cards)
// =============================================
// Sobrescreve a função pedirProduto para também
// preencher o select do formulário de pedidos
const _pedirProdutoOriginal = pedirProduto;

// Redireciona o clique do card para a seção de pedidos
// e pré-seleciona o produto no formulário
function pedirProduto(nomeProduto, preco) {
  // Scroll para a seção de pedidos
  const secaoPedidos = document.getElementById("pedidos");
  const navbarHeight = document.getElementById("mainNavbar").offsetHeight;
  const targetPosition = secaoPedidos.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;

  window.scrollTo({ top: targetPosition, behavior: "smooth" });

  // Aguarda o scroll e então pré-seleciona o produto
  setTimeout(() => {
    const select = document.getElementById("pedProduto");
    const opcaoTexto = `${nomeProduto} – ${preco}`;

    // Tenta encontrar a opção correspondente
    let encontrou = false;
    for (let opt of select.options) {
      if (opt.text.includes(nomeProduto)) {
        opt.selected = true;
        encontrou = true;
        break;
      }
    }

    // Aplica um destaque visual no select
    if (encontrou) {
      select.style.borderColor = "var(--rosa-500)";
      select.style.boxShadow = "0 0 0 3px rgba(233,30,140,0.15)";
      setTimeout(() => {
        select.style.borderColor = "";
        select.style.boxShadow = "";
      }, 2000);
    }

    // Foca no campo nome para o usuário continuar
    document.getElementById("pedNome").focus();
  }, 800);
}

// =============================================
// INICIALIZAÇÃO
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  // Animações de entrada
  initFadeAnimations();

  // Limpa o erro ao digitar nos campos
  document.querySelectorAll(".form-rosa").forEach((campo) => {
    campo.addEventListener("input", function () {
      this.style.borderColor = "";
      this.style.boxShadow = "";
      const alerta = this.parentNode.querySelector(".alerta-leticia");
      if (alerta) alerta.remove();
    });
  });

  // Pequena animação de entrada no hero
  const heroEl = document.querySelector(".hero-text");
  if (heroEl) {
    heroEl.style.opacity = "0";
    heroEl.style.transform = "translateY(24px)";
    setTimeout(() => {
      heroEl.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      heroEl.style.opacity = "1";
      heroEl.style.transform = "translateY(0)";
    }, 200);
  }

  console.log("💗 Letícia Imports – site carregado com sucesso!");
});
