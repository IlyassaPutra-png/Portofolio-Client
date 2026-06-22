import React from "react";

const EMAIL_URL = "mailto:YOUR_EMAIL_HERE";
const IG_URL = "https://instagram.com/YOUR_USERNAME_HERE";
const LINKEDIN_URL = "https://www.linkedin.com/in/YOUR_PROFILE_HERE";

export default function Footer() {
  return (
    <footer className="w-full bg-[#3A506B]">
      {/* Render desain utama footer */}
      <div className="w-full">
        {/* Pastikan file footer.svg bisa diakses lewat /footer.svg */}
        <img
          src="/footer.svg"
          alt="Footer"
          className="w-full h-auto block"
          draggable={false}
        />
      </div>

      {/* Catatan: SVG kamu tidak memiliki tag <a>, jadi link email/IG/LinkedIn
          belum clickable di dalam gambar. Setelah kamu sebutkan area mana yang
          harus bisa diklik, aku bisa buat anchor overlay sesuai posisi SVG. */}
      <div className="sr-only">
        <a href={EMAIL_URL}>Email</a>
        <a href={IG_URL}>Instagram</a>
        <a href={LINKEDIN_URL}>LinkedIn</a>
      </div>
    </footer>
  );
}
