/**
 * greetings.js
 * Module untuk menangani semua fungsi yang berkaitan dengan greeting/sapaan
 * Mengikuti prinsip Single Responsibility Principle (SRP)
 */

const GreetingsModule = {
    /**
     * Menampilkan nama developer di console dan UI
     * Function ini akan dipanggil saat tombol "Tampilkan Nama Saya" diklik
     */
    showMyName: function() {
        // Log ke console untuk debugging
        console.log(`🎯 Nama saya: ${APP_CONFIG.myName}`);
        
        // Buat pesan lengkap
        const message = `${APP_CONFIG.messages.greeting} ${APP_CONFIG.myName}! 👋`;
        
        // Tampilkan di UI
        this.displayOutput(message);
        
        // Update greeting message
        this.updateGreetingMessage(message);
    },
    
    /**
     * Menampilkan output di output box
     * @param {string} message - Pesan yang akan ditampilkan
     */
    displayOutput: function(message) {
        const outputBox = document.getElementById(APP_CONFIG.ui.outputBoxId);
        const outputText = document.getElementById(APP_CONFIG.ui.outputTextId);
        
        // Set text
        outputText.textContent = message;
        
        // Tampilkan box (hapus class hidden)
        outputBox.classList.remove("hidden");
    },
    
    /**
     * Update pesan di greeting section
     * @param {string} message - Pesan baru
     */
    updateGreetingMessage: function(message) {
        const greetingElement = document.getElementById(APP_CONFIG.ui.greetingMessageId);
        greetingElement.textContent = message;
    },
    
    /**
     * Membuat greeting untuk user yang namanya sudah kita tahu
     * @param {string} userName - Nama user
     * @returns {string} Pesan greeting lengkap
     */
    createUserGreeting: function(userName) {
        return `${APP_CONFIG.messages.thankYou}, ${userName}! ${APP_CONFIG.messages.welcomeUser}`;
    }
};

console.log("✅ Greetings module loaded");