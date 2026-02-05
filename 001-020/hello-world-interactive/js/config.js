/**
 * config.js
 * File konfigurasi untuk menyimpan konstanta dan pengaturan aplikasi
 * Best practice: Pisahkan konfigurasi dari logic untuk maintainability
 */

const APP_CONFIG = {
    // Data personal yang akan ditampilkan
    myName: "Budi Santoso",
    
    // Pesan-pesan yang digunakan dalam aplikasi
    messages: {
        welcome: "Tekan tombol di bawah untuk memulai",
        greeting: "Halo! Nama saya adalah",
        askName: "Siapa nama Anda?",
        thankYou: "Terima kasih",
        welcomeUser: "Selamat datang di dunia JavaScript!",
        noName: "Anda tidak memasukkan nama",
        tryAgain: "Silakan coba lagi"
    },
    
    // Pengaturan UI
    ui: {
        outputBoxId: "output-box",
        outputTextId: "output-text",
        greetingMessageId: "greeting-message"
    }
};

// Freeze object agar tidak bisa diubah (immutable)
// Best practice untuk konfigurasi
Object.freeze(APP_CONFIG);

console.log("✅ Config loaded successfully");