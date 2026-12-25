const WHATSAPP_NUMBER = "5511932302548";

const MENU_ITEMS = [
    // 12 Salgadas (35cm - 8 fatias)
    { id: "mucarela", name: "Muçarela", category: "salgadas", price: 46.00, image: "img/site/mucarela.jpg", desc: "Molho de tomate artesanal, muçarela derretida, rodelas de tomate fresco, azeitonas e orégano." },
    { id: "calabresa-pura", name: "Calabresa Tradicional", category: "salgadas", price: 46.00, image: "img/site/calabresa-pura.jpg", desc: "Molho de tomate artesanal, calabresa fatiada curada, azeitonas e orégano (sem cebola)." },
    { id: "calabresa-cebola", name: "Calabresa Acebolada", category: "salgadas", price: 46.00, image: "img/site/calabresa-cebola.jpg", desc: "Molho de tomate artesanal, calabresa fatiada, cebola fresca em rodelas, azeitonas e orégano." },
    { id: "calabresa-requeijao", name: "Calabresa com Requeijão", category: "salgadas", price: 49.00, image: "img/site/calabresa-requeijao.jpg", desc: "Molho de tomate artesanal, calabresa fatiada, cobertura generosa de requeijão cremoso, azeitonas e orégano." },
    { id: "toscana", name: "Toscana", category: "salgadas", price: 48.00, image: "img/site/toscana.jpg", desc: "Molho de tomate artesanal, calabresa moída temperada coberta com muçarela, azeitonas e orégano." },
    { id: "baiana", name: "Baiana", category: "salgadas", price: 48.00, image: "img/site/baiana.jpg", desc: "Molho de tomate artesanal, calabresa moída, ovo cozido picado, cebola, pimenta calabresa e orégano." },
    { id: "bauru", name: "Bauru", category: "salgadas", price: 47.00, image: "img/site/bauru.jpg", desc: "Molho de tomate artesanal, presunto fatiado, muçarela, rodelas de tomate fresco, azeitonas e orégano." },
    { id: "portuguesa", name: "Portuguesa", category: "salgadas", price: 50.00, image: "img/site/portuguesa.jpg", desc: "Molho de tomate artesanal, presunto, muçarela, ovo cozido, cebola, milho verde, azeitonas e orégano." },
    { id: "frango-requeijao", name: "Frango com Requeijão", category: "salgadas", price: 49.00, image: "img/site/frango-requeijao.jpg", desc: "Molho de tomate artesanal, peito de frango desfiado temperado, requeijão cremoso, azeitonas e orégano." },
    { id: "caipira", name: "Caipira", category: "salgadas", price: 49.00, image: "img/site/caipira.jpg", desc: "Molho de tomate artesanal, frango desfiado, milho verde, muçarela derretida, azeitonas e orégano." },
    { id: "marguerita", name: "Marguerita", category: "salgadas", price: 47.00, image: "img/site/marguerita.jpg", desc: "Molho de tomate artesanal, muçarela, rodelas de tomate, parmesão ralado e folhas de manjericão." },
    { id: "bacon", name: "Bacon Crocante", category: "salgadas", price: 49.00, image: "img/site/bacon.jpg", desc: "Molho de tomate artesanal, muçarela, cubos de bacon dourado, cebola, azeitonas e orégano." },

    // 4 Doces (35cm - 8 fatias)
    { id: "brigadeiro", name: "Brigadeiro Artesanal", category: "doces", price: 48.00, image: "img/site/brigadeiro.jpg", desc: "Base cremosa de chocolate meio amargo com creme de leite e granulado de chocolate." },
    { id: "prestigio", name: "Prestígio", category: "doces", price: 49.00, image: "img/site/prestigio.jpg", desc: "Ganache cremosa de chocolate coberta com coco ralado úmido e toque de leite condensado." },
    { id: "confeitos", name: "Confeitos Coloridos", category: "doces", price: 50.00, image: "img/site/confeitos.jpg", desc: "Ganache cremosa de chocolate finalizada com confeitos de chocolate coloridos crocantes." },
    { id: "romeu-julieta", name: "Romeu & Julieta", category: "doces", price: 48.00, image: "img/site/romeu-julieta.jpg", desc: "Muçarela derretida combinada com goiabada cremosa artesanal." },

    // Bebidas
    { id: "refri-2l", name: "Refrigerante 2 Litros", category: "bebidas", price: 20.00, image: "img/site/refri-2l.jpg", desc: "Garrafa 2L bem gelada (consulte sabores disponíveis no WhatsApp)." }
];
  
let cart = [];
let currentCategory = "todas";

function formatBRL(value) {
    return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const filtered = currentCategory === "todas"
        ? MENU_ITEMS
        : MENU_ITEMS.filter(item => item.category === currentCategory);

    grid.innerHTML = filtered.map(item => {
        const badgeLabel = item.category === "salgadas"
            ? "Salgada • 35cm"
            : item.category === "doces"
                ? "Doce • 35cm"
                : "Bebida";

        const photoHTML = item.image
            ? `<img src="${item.image}" alt="${item.name}" class="pizza-photo" loading="lazy" onerror="this.style.display='none'" />`
            : "";

        return `
        <article class="pizza-card ${item.category}">      
          <div>
            ${photoHTML}
            <span class="card-badge ${item.category}">${badgeLabel}</span>
            <h3>${item.name}</h3>
            <p class="pizza-desc">${item.desc}</p>
          </div>
          <div class="card-footer">
            <span class="price-tag">${formatBRL(item.price)}</span>
            <button class="add-btn" onclick="addToCart('${item.id}')">+ Adicionar</button>
          </div>
        </article>
      `;
    }).join("");
} 

function filterMenu(category, btn) {
    currentCategory = category;
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu();
}

function addToCart(itemId) {
    const product = MENU_ITEMS.find(p => p.id === itemId);
    if (!product) return;

    const existing = cart.find(c => c.id === itemId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
    }
    updateCartUI();
}

/* Lógica Meio a Meio (35cm — maior valor) */
function populateHalfSelects() {
    const pizzas = MENU_ITEMS.filter(i => i.category === "salgadas" || i.category === "doces");
    const optionsHTML = pizzas.map(p =>
        `<option value="${p.id}">${p.name} (${formatBRL(p.price)})</option>`
    ).join("");

    const sel1 = document.getElementById("half-flavor-1");
    const sel2 = document.getElementById("half-flavor-2");
    sel1.innerHTML = optionsHTML;
    sel2.innerHTML = optionsHTML;
    if (pizzas.length > 1) sel2.selectedIndex = 1;
    updateHalfPreview();
}

function openHalfModal() {
    populateHalfSelects();
    document.getElementById("half-modal").style.display = "flex";
}

function closeHalfModal() {
    document.getElementById("half-modal").style.display = "none";
}

function updateHalfPreview() {
    const p1 = MENU_ITEMS.find(p => p.id === document.getElementById("half-flavor-1").value);
    const p2 = MENU_ITEMS.find(p => p.id === document.getElementById("half-flavor-2").value);
    if (!p1 || !p2) return;

    const finalPrice = Math.max(p1.price, p2.price);
    document.getElementById("half-preview-price").textContent = formatBRL(finalPrice);
}

function addHalfPizzaToCart() {
    const p1 = MENU_ITEMS.find(p => p.id === document.getElementById("half-flavor-1").value);
    const p2 = MENU_ITEMS.find(p => p.id === document.getElementById("half-flavor-2").value);
    if (!p1 || !p2) return;

    if (p1.id === p2.id) {
        addToCart(p1.id);
        closeHalfModal();
        return;
    }

    const pairIds = [p1.id, p2.id].sort();
    const comboId = `meio-${pairIds[0]}-${pairIds[1]}`;
    const comboName = `1/2 ${p1.name} + 1/2 ${p2.name} (35cm)`;
    const finalPrice = Math.max(p1.price, p2.price);

    const existing = cart.find(c => c.id === comboId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: comboId, name: comboName, price: finalPrice, qty: 1 });
    }

    updateCartUI();
    closeHalfModal();
}

/* Carrinho e Checkout */
function changeQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    const bar = document.getElementById("floating-cart-bar");
    const badge = document.getElementById("cart-count-badge");
    const barTotal = document.getElementById("cart-bar-total");
    const modalList = document.getElementById("cart-items-list");
    const modalTotal = document.getElementById("modal-total-value");

    const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
    const totalValue = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

    if (totalItems === 0) {
        bar.style.display = "none";
        document.getElementById("cart-modal").style.display = "none";
        return;
    }

    bar.style.display = "block";
    badge.textContent = `${totalItems} ${totalItems === 1 ? "item" : "itens"}`;
    barTotal.textContent = formatBRL(totalValue);
    modalTotal.textContent = formatBRL(totalValue);

    modalList.innerHTML = cart.map((item, idx) => `
    <div class="cart-item-row">
      <div>
        <strong>${item.qty}x ${item.name}</strong><br />
        <small>${formatBRL(item.price * item.qty)}</small>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCartModal() {
    const modal = document.getElementById("cart-modal");
    modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function closeModalOnBackdrop(event, modalId) {
    if (event.target.id === modalId) {
        document.getElementById(modalId).style.display = "none";
    }
}

function toggleAddressField() {
    const type = document.getElementById("delivery-type").value;
    document.getElementById("address-group").style.display = type.includes("Entrega") ? "block" : "none";
}

function sendOrderToWhatsApp() {
    const name = document.getElementById("customer-name").value.trim();
    const deliveryType = document.getElementById("delivery-type").value;
    const address = document.getElementById("customer-address").value.trim();
    const payment = document.getElementById("payment-method").value;
    const notes = document.getElementById("order-notes").value.trim();

    if (!name) {
        alert("Por favor, informe seu nome.");
        return;
    }
    if (deliveryType.includes("Entrega") && !address) {
        alert("Por favor, informe o endereço completo para entrega.");
        return;
    }

    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const min = String(now.getMinutes()).padStart(2, "0");
    const orderCode = `CRO - ${dd}/${mm} - ${hh}:${min}`;

    let total = 0;
    let message = `*PEDIDO #${orderCode} — CROSTELLA FORNERIA ARTESANAL*\n\n`;
    message += `*Cliente:* ${name}\n`;
    message += `*Recebimento:* ${deliveryType}\n`;
    if (deliveryType.includes("Entrega")) {
        message += `*Endereço:* ${address}\n`;
    }
    message += `*Pagamento:* ${payment}\n\n`;
    message += `*Itens do Pedido:*\n`;
    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        message += `- ${item.qty}x ${item.name}: ${formatBRL(subtotal)}\n`;
    });
    message += `\n * Total(sem taxa de entrega): ${formatBRL(total)}*\n`;
    if (notes) {
        message += `* Observações:* ${notes} \n`;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", renderMenu);
