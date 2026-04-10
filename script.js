// Data awal
let artikelData = [
  {judul: "Teknologi AI", kategori: "Teknologi"},
  {judul: "Kegiatan Kampus", kategori: "Kampus"},
  {judul: "Berita Nasional", kategori: "Nasional"},
  {judul: "Tips Pemrograman", kategori: "Teknologi"}
];

// Render daftar berita
function renderArtikel() {
  let list = document.getElementById("artikelList");
  list.innerHTML = "";
  artikelData.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.judul} - ${item.kategori}`;
    let btn = document.createElement("button");
    btn.textContent = "Hapus";
    btn.onclick = () => {
      artikelData.splice(index, 1);
      renderArtikel();
    };
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// Validasi Form
document.addEventListener("DOMContentLoaded", function() {
  const form = document.querySelector("form"); // ambil form yang sudah ada

  form.addEventListener("submit", function(e) {
    let valid = true;

    // hapus pesan error lama
    document.querySelectorAll(".error").forEach(el => el.remove());

    // fungsi untuk menampilkan pesan error di bawah field
    function showError(element, message) {
      const error = document.createElement("small");
      error.className = "error";
      error.style.color = "red";
      error.textContent = message;
      element.insertAdjacentElement("afterend", error);
    }

    // Judul Artikel
    const judul = document.getElementById("judul");
    if (judul && judul.value.trim() === "") {
      showError(judul, "Judul artikel wajib diisi.");
      valid = false;
    }

    // Email Penulis
    const email = document.getElementById("email");
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
    if (email && !emailPattern.test(email.value)) {
      showError(email, "Format email tidak valid.");
      valid = false;
    }

    // Password
    const password = document.getElementById("password");
    if (password && password.value.length < 6) {
      showError(password, "Password minimal 6 karakter.");
      valid = false;
    }

    // Nomor Telepon (harus positif)
    const telepon = document.getElementById("telepon");
    if (telepon && (telepon.value === "" || parseInt(telepon.value) <= 0)) {
      showError(telepon, "Nomor telepon harus bernilai positif.");
      valid = false;
    }

    // Kategori Artikel
    const kategori = document.getElementById("kategori");
    if (kategori && kategori.value === "") {
      showError(kategori, "Pilih kategori artikel.");
      valid = false;
    }

    // Jenis Konten (radio)
    const jenis = document.querySelector('input[name="jenis"]:checked');
    if (!jenis) {
      const radioGroup = document.querySelector(".radio-group") || form;
      showError(radioGroup, "Pilih jenis konten.");
      valid = false;
    }

    // Persetujuan (checkbox)
    const persetujuan = document.getElementById("persetujuan");
    if (persetujuan && !persetujuan.checked) {
      showError(persetujuan, "Anda harus menyetujui syarat & ketentuan.");
      valid = false;
    }

    if (!valid) {
      e.preventDefault(); // cegah submit jika ada error
    }
  });
});
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("artikelForm");
  const beritaList = document.getElementById("beritaList");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const judul = document.getElementById("judul").value.trim();
    const email = document.getElementById("email").value.trim();
    const kategori = document.getElementById("kategori").value;
    const jenis = document.querySelector('input[name="jenis"]:checked')?.value;
    const isi = document.getElementById("isi").value.trim();

    if (judul && email && kategori && jenis && isi) {
      const div = document.createElement("div");
      div.className = "berita-item";

      div.innerHTML = `
        <h3>📌 ${judul}</h3>
        <p><strong>📂 Kategori:</strong> ${kategori}</p>
        <p><strong>📝 Jenis Konten:</strong> ${jenis}</p>
        <p><strong>✉️ Penulis:</strong> ${email}</p>
        <p><strong>📖 Isi Berita:</strong><br>${isi}</p>
        <div class="actions">
          <button class="hapus">🗑️ Hapus</button>
        </div>
      `;

      div.querySelector(".hapus").onclick = () => {
        beritaList.removeChild(div);
      };

      beritaList.appendChild(div);
      form.reset();
    }
  });
});
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("artikelForm");
  const beritaList = document.getElementById("beritaList");

  // Fungsi untuk render berita dari localStorage
  function renderBerita() {
    beritaList.innerHTML = "";
    const data = JSON.parse(localStorage.getItem("berita")) || [];
    data.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "berita-item " + item.kategori;

      div.innerHTML = `
        <h3>${item.judul}</h3>
        <p><strong>Kategori:</strong> ${item.kategori}</p>
        <p><strong>Jenis Konten:</strong> ${item.jenis}</p>
        <p><strong>Penulis:</strong> ${item.email}</p>
        <p><strong>Isi Berita:</strong><br>${item.isi}</p>
        <div class="actions">
          <button class="hapus">Hapus</button>
        </div>
      `;

      div.querySelector(".hapus").onclick = () => {
        data.splice(index, 1);
        localStorage.setItem("berita", JSON.stringify(data));
        renderBerita();
      };

      beritaList.appendChild(div);
    });
  }

  // Render berita saat halaman pertama kali dibuka
  renderBerita();

  // Event submit form
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const judul = document.getElementById("judul").value.trim();
    const email = document.getElementById("email").value.trim();
    const kategori = document.getElementById("kategori").value;
    const jenis = document.querySelector('input[name="jenis"]:checked')?.value;
    const isi = document.getElementById("isi").value.trim();

    if (judul && email && kategori && jenis && isi) {
      const data = JSON.parse(localStorage.getItem("berita")) || [];
      data.push({ judul, email, kategori, jenis, isi });
      localStorage.setItem("berita", JSON.stringify(data));
      renderBerita();
      form.reset();
    }
  });
});