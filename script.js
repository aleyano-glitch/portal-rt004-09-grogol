// =========================================================================
// PUSAT KONTEN WEBSITE (Cukup edit bagian di bawah ini untuk update info)
// =========================================================================

const nomorPengurus = "6287786604772";

document.querySelectorAll('.btn-wa[data-surat]').forEach(tombol => {
  const jenisSurat = tombol.getAttribute('data-surat');
  const pesan = "Halo Pengurus RT 004, saya ingin mengajukan " + jenisSurat + ".\n\nNama: \n\NIK KTP: \n\NIK KK: \nAlamat: \nKeperluan: ";
  
  tombol.href = "https://" + "wa.me/" + nomorPengurus + "?text=" + encodeURIComponent(pesan);
  tombol.target = "_blank";
});

// 1. DATA PENGUMUMAN
const dataPengumuman = [
    {
        tanggal: "05 Desember 2026",
        judul: "Rapat Pengurus RT 004/09 dengan warga",
        isi: "Diberitahukan kepada seluruh warga RT 004 bahwa pada hari Sabtu, 19 Desember 2026 pukul 20.00 WIB akan diadakan rapat untuk mengadakan kegiatan malam tahun baru, dan info lain seperti informasi dari BKKB dll.",
        penting: true
    },
    {
        tanggal: "05 Desember 2026",
        judul: "Pembayaran Iuran Kebersihan & Keamanan",
        isi: "Iuran bulanan warga naik menjadi sebesar Rp 15.000/KK efektif awal tahun 2027 dapat dibayarkan melalui Bendahara RT atau transfer ke rekening kas RT paling lambat tanggal 10 setiap bulannya.",
        penting: false
    }
];

// 2. DATA KEGIATAN WARGA
const dataKegiatan = [
    {
        waktu: "Setiap Sabtu Malam • 20.00 WIB",
        nama: "Arisan warga RT 004",
        lokasi: "Pos Kamling RT 004",
        deskripsi: "Kegiatan rutin bulananan pada minggu pertama setiap bulannya."
    },
    {
        waktu: "Minggu Ke-2 • 08.00 WIB",
        nama: "Posyandu Balita & Lansia",
        lokasi: "Yayasan Masjid Al Karomah",
        deskripsi: "Pemeriksaan kesehatan rutin, penimbangan balita, dan pemberian makanan tambahan bekerja sama dengan Puskesmas setempat."
    }
];

// 3. DATA GALERI FOTO (Pastikan nama file sesuai dengan yang di dalam folder 'img/')
const dataGaleri = [
    {
        file: "img/kerja-bakti.jpeg",
        judul: "Kerja Bakti K3 bersama PPSU Kelurahan Grogol",
        tanggal: "Februari 2026",
        keterangan: "Warga bergotong royong membersihkan sampah menyambut musim hujan."
    },
    {
        file: "img/mediasi-warga.jpeg",
        judul: "Kegiatan Mediasi Pengurus RT/RW dengan pemilik rumah warga RT 004/09",
        tanggal: "April 2026",
        keterangan: "dilakukan beberapa kali mediasi terkait izin merenovasi rumah atau membangun pagar di sekeliling lingkugan RT 004/09."
    },
    {
        file: "img/carnaval.jpeg",
        judul: "Peringatan HUT RI ke-81",
        tanggal: "Agustus 2026",
        keterangan: "Suasana kemeriahan lomba anak-anak dan carnaval warga RT 004 dan merebut juara 2 ditambahkan Juara terfavorite karena terdapat kesalahan perhitungan dewan juri dalam menentukan juara 1."
    }
];

   const dataPenghargaan = [
    {   
        file: "img/juara-dua-carnaval-2026.jpg",
        judul: "Juara 2 Karnaval HUT RI ke-81",
        tanggal: "Agustus 2026",
        keterangan: "Prestasi dan kekompakan warga RT 004/09 Grogol sehingga meraih juara 2 dan juara terfavorit"
    },
     {   
        file: "img/juara-favorite-carnaval-2026.jpg",
        judul: "Juara terfavorite Karnaval HUT RI ke-81",
        tanggal: "Agustus 2026",
        keterangan: "Prestasi dan kekompakan warga RT 004/09 Grogol sehingga meraih juara 2 dan juara terfavorit"
    },
     {
        file: "img/juara-dua-kebersihan-2026.jpg",
        judul: "Apresiasi Lingkungan Bersih K3",
        tanggal: "Agustus 2026",
        keterangan: "Penghargaan atas sinergi warga RT 004/09 dalam menghias lingkungan dan menjaga kebersihan."
    },
     {
        file: "img/juara-satu-carnaval-2025.jpg",
        judul: "Juara 1 Karnaval HUT RI ke-80",
        tanggal: "Agustus 2025",
        keterangan: "Prestasi warga RT 004/09 dalam memeriahkan perlombaan tingkat RW09."
    },
    {
        file: "img/juara-dua-kebersihan-2025.jpg",
        judul: "Apresiasi Lingkungan Bersih K3",
        tanggal: "Agustus 2025",
        keterangan: "Penghargaan atas sinergi warga RT 004/09 dalam menghias lingkungan dan menjaga kebersihan."
    },
      {
        file: "img/juara-satu-kebersihan-2024.jpg",
        judul: "Juara 1 lomba Kebersihan & Administrasi HUT RI ke 79",
        tanggal: "Agustus 2024",
        keterangan: "Penghargaan atas sinergi warga RT 004/09 dan dewan juri oleh Kelurahan Grogol."
    },
      {
        file: "img/juara-tiga-catur-2025.jpg",
        judul: "Juara 3 lomba catur HUT RI ke 80",
        tanggal: "Agustus 2025",
        keterangan: "Penghargaan atas turnament catur tingkat RW mewakili RT 004/09."
    }
];
const dataPiagam = [
    {   
        file: "img/piagam-ketua-kpps-2024.jpg",
        judul: "PEMILU 2024",
        tanggal: "Februari 2024",
        keterangan: "Ketua RT terlibat aktif dalam kegiatan sebagai Ketua KPPS"
    },
     {   
        file: "img/piagam-kpps-agus-2024.jpg",
        judul: "PEMILU 2024",
        tanggal: "Februari 2024",
        keterangan: "Sekretatis RT terlibat aktif dalam kegiatan sebagai Anggota KPPS"
    },
     {
        file: "img/piagam-kpps-2024.jpg",
        judul: "PEMILU 2024",
        tanggal: "Februari 2024",
        keterangan: "Bendahara RT terlibat aktif dalam kegiatan sebagai Anggota KPPS"
    }
  ];

// 4. DATA VISI & MISI
const dataVisiMisi = {
    visi: "Mewujudkan lingkungan RT 004 / RW 09 yang aman, bersih, rukun, transparan, dan saling peduli antar warga.",
    misi: [
        "Meningkatkan keamanan dan ketertiban lingkungan melalui sistem ronda aktif dan pemasangan CCTV wilayah.",
        "Menjaga kebersihan serta kelestarian lingkungan melalui kerja bakti rutin dan pengelolaan sampah terpadu.",
        "Menyelenggarakan administrasi dan pengelolaan keuangan kas RT yang jujur, terbuka, dan dapat diakses seluruh warga.",
        "Mempererat kerukunan serta semangat gotong royong dalam kegiatan sosial maupun keagamaan.",
        "Digitalilasi sistem administrasi baik pendataan warga maupun kas RT supaya bisa di akses secara realtime."
    ]
};

// 5. DATA STRUKTUR ORGANISASI & KONTAK
const dataPengurus = [
    { jabatan: "Ketua RT", nama: "Bpk. M. Ali Wahyudin", blok: "RT 004/09 Grogol", wa: "6287786604772" },
    { jabatan: "Sekretaris", nama: "Bpk. Agus Kurniawan", blok: "RT 004/09 Grogol", wa: "6283891942004" },
    { jabatan: "Bendahara", nama: "Ibu. Radita Millati", blok: "RT 004/09 Grogol", wa: "6285771239057" },
     { jabatan: "Dasawisma", nama: "Ibu. Yuyun Kurnia", blok: "RT 004/09 Grogol", wa: "6288294455671" }
];

// =========================================================================
// LOGIKA TAMPILAN OTOMATIS (Jangan mengubah atau menghapus bagian bawah ini)
// =========================================================================

function bukaTab(tabId, btnElement) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btnElement.classList.add('active');
}

function renderKonten() {
    // 1. Render Pengumuman
    const wadahPengumuman = document.getElementById('daftar-pengumuman');
    dataPengumuman.forEach(item => {
        const kelasPenting = item.penting ? 'penting' : '';
        const labelPenting = item.penting ? ' • ⚠️ PENTING' : '';
        wadahPengumuman.innerHTML += `
            <div class="card pengumuman-card ${kelasPenting}">
                <span class="badge-tgl">${item.tanggal}${labelPenting}</span>
                <h3 style="margin-bottom: 0.4rem;">${item.judul}</h3>
                <p>${item.isi}</p>
            </div>
        `;
    });

    // 2. Render Kegiatan
    const wadahKegiatan = document.getElementById('daftar-kegiatan');
    dataKegiatan.forEach(item => {
        wadahKegiatan.innerHTML += `
            <div class="card">
                <span class="kegiatan-tag">${item.waktu}</span>
                <h3 style="margin-bottom: 0.3rem;">${item.nama}</h3>
                <p style="font-size: 0.85rem; color: #64748b; margin-bottom: 0.6rem;">📍 Lokasi: ${item.lokasi}</p>
                <p style="font-size: 0.95rem;">${item.deskripsi}</p>
            </div>
        `;
    });

    // 3. Render Galeri Foto
    const wadahGaleri = document.getElementById('daftar-galeri');
    dataGaleri.forEach(foto => {
        wadahGaleri.innerHTML += `
            <div class="card galeri-card">
                <img src="${foto.file}" alt="${foto.judul}" loading="lazy">
                <div class="galeri-caption">
                    <span>📅 ${foto.tanggal}</span>
                    <h3>${foto.judul}</h3>
                    <p style="font-size: 0.9rem; color: #475569;">${foto.keterangan}</p>
                </div>
            </div>
        `;
    });
      // 3B. Render Pencapaian
    const wadahPenghargaan = document.getElementById('daftar-penghargaan');
    if (wadahPenghargaan) {
        dataPenghargaan.forEach(item => {
            wadahPenghargaan.innerHTML += `
                <div class="card galeri-card">
                    <img src="${item.file}" alt="${item.judul}" loading="lazy">
                    <div class="galeri-caption">
                        <span>🏆 ${item.tanggal}</span>
                        <h3>${item.judul}</h3>
                        <p style="font-size: 0.9rem; color: #475569;">${item.keterangan}</p>
                    </div>
                </div>
            `;
        });
    }
 // 6. Render Penghargaan
    const wadahPiagam = document.getElementById('daftar-piagam');
    if (wadahPiagam) {
        dataPiagam.forEach(item => {
            wadahPiagam.innerHTML += `
                <div class="card galeri-card">
                    <img src="${item.file}" alt="${item.judul}" loading="lazy">
                    <div class="galeri-caption">
                        <span>🏆 ${item.tanggal}</span>
                        <h3>${item.judul}</h3>
                        <p style="font-size: 0.9rem; color: #475569;">${item.keterangan}</p>
                    </div>
                </div>
            `;
        });
    }
    // 4. Render Visi & Misi
    document.getElementById('teks-visi').innerText = `"${dataVisiMisi.visi}"`;
    const wadahMisi = document.getElementById('daftar-misi');
    dataVisiMisi.misi.forEach(misi => {
        wadahMisi.innerHTML += `<li>${misi}</li>`;
    });
       // 5. Render Struktur Pengurus
    const wadahPengurus = document.getElementById('daftar-pengurus');
    dataPengurus.forEach(p => {
        const pesan = encodeURIComponent("Halo " + p.nama + " (" + p.jabatan + " RT 004), saya warga ingin bertanya...");
        const linkLangsung = "whatsapp://send?phone=" + p.wa + "&text=" + pesan;
        
        wadahPengurus.innerHTML += `
            <div class="card">
                <span class="jabatan">${p.jabatan}</span>
                <h3 style="margin: 0.3rem 0;">${p.nama}</h3>
                <p style="color: #64748b; font-size: 0.9rem;">Alamat: ${p.blok}</p>
                <a href="${linkLangsung}" class="btn-wa">
                    💬 Hubungi via WhatsApp
                </a>
            </div>
        `;
    });
}

renderKonten();
