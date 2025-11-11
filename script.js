// === DATA PRODUK ===
const cakes = [
  { nama: "Red Velvet", harga: 75000, gambar: "images/redvelvet.jpg" },
  { nama: "Chocolate Lava", harga: 85000, gambar: "images/coklat.jpg" },
  { nama: "Cheesecake", harga: 90000, gambar: "images/chese.jpg" },
  { nama: "Matcha Cake", harga: 80000, gambar: "images/macha.jpg" },
  { nama: "Taro Cake", harga: 78000, gambar: "images/taro.jpg" },
  { nama: "Pandan Cake", harga: 70000, gambar: "images/pandan.jpg" },
  { nama: "strawberyCake", harga: 72000, gambar: "images/strawbery.jpg" },
  { nama: "Caramel Cake", harga: 83000, gambar: "images/caramel.jpg" },
];


// === TAMPILKAN PRODUK DI HALAMAN PRODUK ===
const produkContainer = document.getElementById("produkContainer");

if (produkContainer) {
  cakes.forEach(cake => {
    const card = document.createElement("div");
    card.classList.add("produk-card");
    card.innerHTML = `
      <img src="${cake.gambar}" alt="${cake.nama}" />
      <h3>${cake.nama}</h3>
      <p>Harga: Rp ${cake.harga.toLocaleString()}</p>
      <button onclick="beli('${cake.nama}')">Beli Sekarang</button>
    `;
    produkContainer.appendChild(card);
  });
}

// === FUNGSI BELI ===
function beli(nama) {
  alert(`Anda memilih membeli ${nama}. Terima kasih! 🍰`);
}

// === FORM KONTAK ===
const form = document.getElementById("formPesan");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value;
    const status = document.getElementById("statusPesan");
    status.innerText = `Terima kasih, ${nama}! Pesan Anda telah terkirim. 💌`;
    form.reset();
  });
}
