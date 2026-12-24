// === 1. LOGIKA FORM KONTAK (WHATSAPP + EMAIL) ===
const contactForm = document.getElementById("contact-form");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputPesan = document.getElementById("pesan");
const formStatus = document.getElementById("form-status");
const btnEmail = document.getElementById("btn-email");

// Ganti dengan nomor WhatsApp (awalan 62) dan alamat email kamu sendiri
const NOMOR_WA = "6281342282713";
const ALAMAT_EMAIL = "ardiansyahandi678@gmail.com";

function ambilDataForm() {
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();

  if (!nama || !email || !pesan) {
    formStatus.classList.add("error");
    formStatus.textContent =
      "Mohon lengkapi nama, email, dan pesan terlebih dahulu.";
    return null;
  }

  return { nama, email, pesan };
}

if (contactForm) {
  // Alur 1: Kirim via WhatsApp
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = ambilDataForm();
    if (!data) return;

    const teksPesan = `Halo Ardiansyah, saya ${data.nama}.\nEmail: ${data.email}\n\nPesan:\n${data.pesan}`;
    const urlWA = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teksPesan)}`;

    formStatus.classList.remove("error");
    formStatus.textContent = `Sip, ${data.nama}! Pesanmu siap dikirim lewat WhatsApp.`;

    window.open(urlWA, "_blank", "noopener,noreferrer");
    contactForm.reset();
  });
}

if (contactForm && btnEmail) {
  // Alur 2: Kirim via Email (membuka aplikasi email default lewat mailto:)
  btnEmail.addEventListener("click", function () {
    // Cek validasi bawaan HTML (kolom kosong / format email salah)
    if (!contactForm.reportValidity()) return;

    const data = ambilDataForm();
    if (!data) return;

    const subjek = `Pesan Portofolio dari ${data.nama}`;
    const isiEmail = `Halo Ardiansyah,\n\nNama: ${data.nama}\nEmail: ${data.email}\n\nPesan:\n${data.pesan}`;
    const urlEmail = `mailto:${ALAMAT_EMAIL}?subject=${encodeURIComponent(subjek)}&body=${encodeURIComponent(isiEmail)}`;

    formStatus.classList.remove("error");
    formStatus.textContent = `Sip, ${data.nama}! Aplikasi email sedang dibuka untuk melanjutkan pengiriman.`;

    window.location.href = urlEmail;
    contactForm.reset();
  });
}

// === 2. EFEK SCROLL REVEAL (INTERSECTION OBSERVER) ===
const elemenReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const pengamatScroll = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("muncul");
          // Hentikan pengamatan agar animasi cukup berjalan sekali
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -60px 0px",
    },
  );

  elemenReveal.forEach(function (el) {
    pengamatScroll.observe(el);
  });
} else {
  // Cadangan untuk browser lama agar konten tetap terlihat
  elemenReveal.forEach(function (el) {
    el.classList.add("muncul");
  });
}

// === 3. LOGIKA MENU HAMBURGER (MOBILE) ===
const tombolMenu = document.getElementById("menu-toggle");
const daftarMenu = document.querySelector(".nav-links");
const areaNavbar = document.querySelector(".navbar");

if (tombolMenu && daftarMenu) {
  tombolMenu.setAttribute("aria-expanded", "false");

  function tutupMenu() {
    daftarMenu.classList.remove("aktif");
    tombolMenu.textContent = "☰";
    tombolMenu.setAttribute("aria-label", "Buka menu");
    tombolMenu.setAttribute("aria-expanded", "false");
  }

  tombolMenu.addEventListener("click", function () {
    const sedangTerbuka = daftarMenu.classList.toggle("aktif");
    tombolMenu.textContent = sedangTerbuka ? "✕" : "☰";
    tombolMenu.setAttribute(
      "aria-label",
      sedangTerbuka ? "Tutup menu" : "Buka menu",
    );
    tombolMenu.setAttribute("aria-expanded", sedangTerbuka ? "true" : "false");
  });

  // Tutup menu otomatis saat salah satu tautan navigasi diklik
  daftarMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", tutupMenu);
  });

  // Tutup menu jika pengunjung mengetuk area di luar navbar
  document.addEventListener("click", function (event) {
    if (areaNavbar && !areaNavbar.contains(event.target)) {
      tutupMenu();
    }
  });
}
