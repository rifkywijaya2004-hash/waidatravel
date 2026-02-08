// 1. Init AOS
AOS.init({ duration: 1000, once: true });

// 2. HAMBURGER MENU LOGIC (GARIS 3)
const hamburger = document.getElementById('hamburger-btn');
const sideMenu = document.getElementById('side-menu');
const closeBtn = document.getElementById('close-btn');

function toggleMenu() {
    sideMenu.classList.toggle('active');
    // Lock scroll when menu is open
    document.body.style.overflow = sideMenu.classList.contains('active') ? 'hidden' : 'auto';
}

hamburger.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', toggleMenu);

// 3. Clone Tracks for Infinite Loop
const cloneMarquee = (id) => {
    const track = document.getElementById(id);
    if(track) track.innerHTML += track.innerHTML;
};
cloneMarquee('track1');
cloneMarquee('track2');
cloneMarquee('review-track'); // Gue nyalain buat review track juga

// 4. Music Logic
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
const musicStatus = document.getElementById('musicStatus');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        musicStatus.innerText = "Play Music";
    } else {
        bgMusic.play().catch(e => console.log("User must interact first"));
        musicStatus.innerText = "Music On";
    }
    isPlaying = !isPlaying;
});

// 5. Auto Fill Packet Select
function selectPacket(name) {
    document.getElementById('pilih-paket').value = name;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
}

// 6. WhatsApp Booking Logic
document.getElementById('wa-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = document.getElementById('nama').value;
    const paket = document.getElementById('pilih-paket').value;
    const tgl = document.getElementById('tanggal').value;
    const pax = document.getElementById('peserta').value;
    const phone = "6282237948695";

    const waText = `*HALO WAIDA TRAVEL (NEW BOOKING)*%0A` +
                   `----------------------------------%0A` +
                   `*Nama Pemesan:* ${nama}%0A` +
                   `*Pilihan Paket:* ${paket}%0A` +
                   `*Tanggal Trip:* ${tgl}%0A` +
                   `*Jumlah Peserta:* ${pax} Orang%0A` +
                   `----------------------------------%0A` +
                   `Mohon info ketersediaan dan detail lanjutnya. Terima kasih!`;

    window.open(`https://api.whatsapp.com/send?phone=${phone}&text=${waText}`, '_blank');
});