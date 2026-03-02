const products = [
  {
    id: 1,
    name: "Neo Tokyo Night",
    description: "Paisagem cyberpunk com chuva neon e reflexos cinematográficos.",
    price: 89,
    gradient: "linear-gradient(120deg, #1f3bff, #a94bff)",
  },
  {
    id: 2,
    name: "Savanna Gold",
    description: "Cena realista de vida selvagem com luz dourada de pôr do sol.",
    price: 79,
    gradient: "linear-gradient(120deg, #ff9f43, #ff5e62)",
  },
  {
    id: 3,
    name: "Ocean Dream",
    description: "Mar cristalino em ultra definição para campanhas de turismo.",
    price: 92,
    gradient: "linear-gradient(120deg, #00b4db, #0083b0)",
  },
  {
    id: 4,
    name: "Minimal Loft",
    description: "Ambiente interno minimalista ideal para branding de design.",
    price: 74,
    gradient: "linear-gradient(120deg, #818181, #3d3d3d)",
  },
  {
    id: 5,
    name: "Aurora Peaks",
    description: "Montanhas cobertas por aurora boreal com estética editorial.",
    price: 97,
    gradient: "linear-gradient(120deg, #02aab0, #00cdac)",
  },
  {
    id: 6,
    name: "Future Portrait",
    description: "Retrato artístico futurista perfeito para capas e campanhas.",
    price: 86,
    gradient: "linear-gradient(120deg, #7f53ac, #647dee)",
  },
];

const cart = [];

const productGrid = document.getElementById("productGrid");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (p) => `
        <article class="product">
          <div class="thumb" style="background:${p.gradient}">
            8K EXCLUSIVO
          </div>
          <div class="product-body">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <div class="product-footer">
              <strong>${money(p.price)}</strong>
              <button class="add" data-id="${p.id}">Adicionar</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCart() {
  cartItems.innerHTML = cart.length
    ? cart
        .map(
          (item) => `
            <li class="cart-row">
              <span>${item.name}</span>
              <strong>${money(item.price)}</strong>
            </li>
          `
        )
        .join("")
    : "<li>Nenhum item no carrinho.</li>";

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = money(total);
  cartCount.textContent = cart.length;
}

productGrid.addEventListener("click", (event) => {
  if (!event.target.classList.contains("add")) return;

  const productId = Number(event.target.dataset.id);
  const selected = products.find((p) => p.id === productId);
  cart.push(selected);
  renderCart();
});

document.getElementById("cartButton").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
});

renderProducts();
renderCart();
