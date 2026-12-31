// مطعم الشام — menu, cart, and WhatsApp order builder (vanilla JS, no build step)

// ---- Configuration: replace with the restaurant's real numbers ----
const WHATSAPP_NUMBER = "201000000000"; // international format, digits only
const DELIVERY_FEE = 30;                // EGP
const CURRENCY = "ج.م";

// ---- Menu data: edit names, descriptions, and prices here ----
const MENU = [
  // Grill / مشويات
  { id: "g1", cat: "grill",    emoji: "🥩", name: "مشكّل مشويات الشام", desc: "كباب وكفتة وشيش طاووق وريش على الفحم، مع أرز وبطاطس", price: 240 },
  { id: "g2", cat: "grill",    emoji: "🍢", name: "كباب حلبي",          desc: "لحم بقري متبّل على الطريقة الحلبية، يُشوى على الفحم",     price: 190 },
  { id: "g3", cat: "grill",    emoji: "🍗", name: "شيش طاووق",          desc: "قطع دجاج متبّلة بالثوم والليمون مع صوص الثومية",        price: 160 },
  { id: "g4", cat: "grill",    emoji: "🍖", name: "ريش ضأن",            desc: "ريش ضأن مشوية بتتبيلة الشام الخاصة",                     price: 280 },
  // Mains / أطباق رئيسية
  { id: "m1", cat: "mains",    emoji: "🥙", name: "شاورما لحم",         desc: "شاورما لحم في خبز صاج مع طحينة وبقدونس وبصل",            price: 95 },
  { id: "m2", cat: "mains",    emoji: "🌯", name: "شاورما دجاج",        desc: "شاورما دجاج مع ثومية ومخلل وبطاطس",                      price: 85 },
  { id: "m3", cat: "mains",    emoji: "🍚", name: "مندي دجاج",          desc: "دجاج مدخّن على أرز بسمتي متبّل مع صوص الدقوس",           price: 150 },
  { id: "m4", cat: "mains",    emoji: "🥘", name: "فتة شامية",          desc: "فتة حمص بالسمن البلدي والمكسرات",                        price: 90 },
  // Sides / مقبلات وسلطات
  { id: "s1", cat: "sides",    emoji: "🥗", name: "فتوش",               desc: "خضار طازجة مع خبز محمّص ودبس رمان",                      price: 55 },
  { id: "s2", cat: "sides",    emoji: "🧆", name: "حمص بالطحينة",       desc: "حمص كريمي بزيت الزيتون والبابريكا",                      price: 45 },
  { id: "s3", cat: "sides",    emoji: "🍟", name: "بطاطس مقرمشة",       desc: "بطاطس ذهبية مع بهارات الشام",                            price: 40 },
  { id: "s4", cat: "sides",    emoji: "🫒", name: "متبل باذنجان",        desc: "باذنجان مشوي مع طحينة ورمان",                            price: 50 },
  // Desserts & drinks / حلويات ومشروبات
  { id: "d1", cat: "desserts", emoji: "🍮", name: "أم علي بالمكسرات",   desc: "أم علي ساخنة بالقشطة والمكسرات",                         price: 65 },
  { id: "d2", cat: "desserts", emoji: "🍰", name: "كنافة نابلسية",      desc: "كنافة بالجبن العكاوي والفستق الحلبي",                     price: 75 },
  { id: "d3", cat: "desserts", emoji: "🥤", name: "عصير برتقال طازج",   desc: "يُعصر عند الطلب",                                        price: 35 },
  { id: "d4", cat: "desserts", emoji: "☕", name: "قهوة عربية",          desc: "قهوة عربية بالهيل مع تمر",                               price: 30 },
];

const cart = new Map(); // id -> quantity
const byId = Object.fromEntries(MENU.map((item) => [item.id, item]));
const fmt = (n) => `${n.toLocaleString("ar-EG")} ${CURRENCY}`;

// ---- Render menu ----
const menuGrid = document.getElementById("menuGrid");

function renderMenu(filter = "all") {
  menuGrid.innerHTML = MENU
    .filter((item) => filter === "all" || item.cat === filter)
    .map((item) => `
      <article class="menu-card">
        <div class="emoji" aria-hidden="true">${item.emoji}</div>
        <h3>${item.name}</h3>
        <p class="desc">${item.desc}</p>
        <div class="row">
          <span class="price">${fmt(item.price)}</span>
          <button class="add-btn" data-add="${item.id}" type="button">أضف للطلب +</button>
        </div>
      </article>`)
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.filter);
  });
});

// ---- Cart ----
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const subtotalEl = document.getElementById("cartSubtotal");
const deliveryEl = document.getElementById("cartDelivery");
const totalEl = document.getElementById("cartTotal");
const floatingCountEl = document.getElementById("floatingCount");

function cartSubtotal() {
  let sum = 0;
  for (const [id, qty] of cart) sum += byId[id].price * qty;
  return sum;
}

function renderCart() {
  const entries = [...cart.entries()];
  cartEmptyEl.hidden = entries.length > 0;
  cartItemsEl.innerHTML = entries.map(([id, qty]) => `
    <li>
      <span class="name">${byId[id].emoji} ${byId[id].name}</span>
      <span class="qty-controls">
        <button type="button" data-dec="${id}" aria-label="تقليل">−</button>
        <strong>${qty}</strong>
        <button type="button" data-inc="${id}" aria-label="زيادة">+</button>
      </span>
      <strong>${fmt(byId[id].price * qty)}</strong>
    </li>`).join("");

  const subtotal = cartSubtotal();
  const delivery = subtotal > 0 ? DELIVERY_FEE : 0;
  subtotalEl.textContent = fmt(subtotal);
  deliveryEl.textContent = fmt(delivery);
  totalEl.textContent = fmt(subtotal + delivery);

  const count = entries.reduce((n, [, qty]) => n + qty, 0);
  floatingCountEl.textContent = count > 0 ? `(${count})` : "";
}

// Add / quantity buttons (event delegation, works after menu re-renders)
document.addEventListener("click", (event) => {
  const addBtn = event.target.closest("[data-add]");
  if (addBtn) {
    const id = addBtn.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    addBtn.classList.add("added");
    addBtn.textContent = "تمت الإضافة ✓";
    setTimeout(() => {
      addBtn.classList.remove("added");
      addBtn.textContent = "أضف للطلب +";
    }, 900);
    return;
  }
  const incBtn = event.target.closest("[data-inc]");
  if (incBtn) {
    const id = incBtn.dataset.inc;
    cart.set(id, cart.get(id) + 1);
    renderCart();
    return;
  }
  const decBtn = event.target.closest("[data-dec]");
  if (decBtn) {
    const id = decBtn.dataset.dec;
    const qty = cart.get(id) - 1;
    if (qty <= 0) cart.delete(id); else cart.set(id, qty);
    renderCart();
  }
});

// ---- Order form -> WhatsApp message ----
document.getElementById("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const name = (data.get("name") || "").trim();
  const phone = (data.get("phone") || "").trim();
  const address = (data.get("address") || "").trim();
  const notes = (data.get("notes") || "").trim();
  const errorEl = document.getElementById("formError");

  if (!name || phone.length < 7 || !address || cart.size === 0) {
    errorEl.hidden = false;
    errorEl.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  errorEl.hidden = true;

  const lines = [...cart.entries()].map(
    ([id, qty]) => `• ${byId[id].name} × ${qty} — ${fmt(byId[id].price * qty)}`
  );
  const subtotal = cartSubtotal();
  const message = [
    "مرحبًا مطعم الشام، عايز أطلب:",
    "",
    ...lines,
    "",
    `المجموع: ${fmt(subtotal)}`,
    `التوصيل: ${fmt(DELIVERY_FEE)}`,
    `الإجمالي: ${fmt(subtotal + DELIVERY_FEE)}`,
    "",
    `الاسم: ${name}`,
    `الهاتف: ${phone}`,
    `العنوان: ${address}`,
    notes ? `ملاحظات: ${notes}` : null,
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

// ---- Mobile nav ----
const navToggle = document.getElementById("navToggle");
const mainNav = document.querySelector(".main-nav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => mainNav.classList.remove("open"))
);

// ---- Init ----
document.getElementById("year").textContent = new Date().getFullYear();
renderMenu();
renderCart();
