/**
 * main.js
 * File utama untuk inisialisasi aplikasi dan event handling
 * Mengikuti pattern: Initialize -> Bind Events -> Handle Events
 */

const App = {
    /**
     * Inisialisasi aplikasi
     * Function ini akan dijalankan saat halaman selesai dimuat
     */
    init: function() {
        console.log("🚀 Aplikasi dimulai...");
        
        // Tampilkan alert welcome saat halaman pertama kali dibuka
        this.showWelcomeAlert();
        
        // Setup event listeners untuk semua tombol
        this.bindEvents();
        
        console.log("✅ Aplikasi siap digunakan!");
    },
    
    /**
     * Menampilkan welcome alert
     * Alert akan muncul saat halaman pertama kali dibuka
     */
    showWelcomeAlert: function() {
        alert("🎉 Selamat datang di Hello World Interactive!\n\nIni adalah project JavaScript pertama Anda.");
    },
    
    /**
     * Bind semua event listeners
     * Best practice: Pisahkan event binding dari logic
     */
    bindEvents: function() {
        // Get semua button elements
        const btnShowName = document.getElementById("btn-show-name");
        const btnAskName = document.getElementById("btn-ask-name");
        const btnReset = document.getElementById("btn-reset");
        
        // Bind click events
        btnShowName.addEventListener("click", this.handleShowName.bind(this));
        btnAskName.addEventListener("click", this.handleAskName.bind(this));
        btnReset.addEventListener("click", this.handleReset.bind(this));
        
        console.log("📌 Event listeners terpasang");
    },
    
    /**
     * Handler untuk tombol "Tampilkan Nama Saya"
     * @param {Event} event - Event object dari click
     */
    handleShowName: function(event) {
        console.log("🖱️ Tombol 'Tampilkan Nama Saya' diklik");
        
        // Panggil function dari GreetingsModule
        GreetingsModule.showMyName();
    },
    
    /**
     * Handler untuk tombol "Tanyakan Nama Anda"
     * @param {Event} event - Event object dari click
     */
    handleAskName: function(event) {
        console.log("🖱️ Tombol 'Tanyakan Nama Anda' diklik");
        
        // Panggil function dari UserInputModule
        UserInputModule.askUserName();
    },
    
    /**
     * Handler untuk tombol "Reset"
     * @param {Event} event - Event object dari click
     */
    handleReset: function(event) {
        console.log("🔄 Reset aplikasi...");
        
        // Reset greeting message ke default
        const greetingElement = document.getElementById(APP_CONFIG.ui.greetingMessageId);
        greetingElement.textContent = APP_CONFIG.messages.welcome;
        
        // Sembunyikan output box
        const outputBox = document.getElementById(APP_CONFIG.ui.outputBoxId);
        outputBox.classList.add("hidden");
        
        // Clear console (optional)
        console.clear();
        console.log("✅ Aplikasi direset ke kondisi awal");
    }
};

/**
 * DOMContentLoaded Event
 * Event ini akan fired saat HTML selesai dimuat (parsed)
 * Best practice: Tunggu DOM ready sebelum manipulasi element
 */
document.addEventListener("DOMContentLoaded", function() {
    console.log("📄 DOM Content Loaded");
    
    // Inisialisasi aplikasi
    App.init();
});

/**
 * Window Load Event
 * Event ini fired saat SEMUA resource (gambar, CSS, dll) selesai dimuat
 */
window.addEventListener("load", function() {
    console.log("🌐 Window fully loaded");
});

console.log("✅ Main module loaded");