const WA = "6285218267489";
const productRoot = document.getElementById("products");
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
fetch("content/products.json")
  .then(r => { if (!r.ok) throw new Error("Gagal memuat katalog"); return r.json(); })
  .then(products => {
    if (!products.length) { productRoot.innerHTML = "<p>Produk akan segera hadir.</p>"; return; }
    productRoot.innerHTML = products.map(p => `
      <article class="product-card">
        <div class="product-image">${p.image ? `<img src="${p.image}" alt="${p.name}">` : `<span class="product-placeholder">✦</span>`}</div>
        <div class="product-info"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description || "")}</p>
        ${p.price ? `<div class="product-price">${escapeHtml(p.price)}</div>` : ""}
        <a class="order-link" href="https://wa.me/${WA}?text=${encodeURIComponent("Halo ZAYMAR BUMBU, saya ingin bertanya tentang " + p.name)}" target="_blank" rel="noopener">TANYA / PESAN ↗</a></div>
      </article>`).join("");
  })
  .catch(() => { productRoot.innerHTML = "<p>Produk belum dapat dimuat. Silakan hubungi kami melalui WhatsApp.</p>"; });
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
