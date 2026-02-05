/**
 * userInput.js
 * Module untuk menangani semua interaksi input dari user
 * Menggunakan prompt() dan validasi input
 */

const UserInputModule = {
    /**
     * Menanyakan nama user menggunakan prompt dialog
     * Function ini akan dipanggil saat tombol "Tanyakan Nama Anda" diklik
     */
    askUserName: function() {
        // Tampilkan prompt dialog untuk input
        const userName = prompt(APP_CONFIG.messages.askName);
        
        // Validasi input
        if (this.isValidInput(userName)) {
            // Input valid, proses nama user
            this.processUserName(userName);
        } else {
            // Input tidak valid, tampilkan pesan error
            this.handleInvalidInput();
        }
    },
    
    /**
     * Validasi input dari user
     * @param {string|null} input - Input dari user
     * @returns {boolean} true jika valid, false jika tidak
     */
    isValidInput: function(input) {
        // Check apakah input bukan null (user tidak klik cancel)
        // Check apakah input bukan string kosong atau hanya spasi
        return input !== null && input.trim() !== "";
    },
    
    /**
     * Memproses nama user yang valid
     * @param {string} userName - Nama user yang sudah divalidasi
     */
    processUserName: function(userName) {
        // Trim whitespace di awal dan akhir
        const cleanName = userName.trim();
        
        // Log ke console
        console.log(`👤 User name: ${cleanName}`);
        
        // Buat greeting message
        const greetingMessage = GreetingsModule.createUserGreeting(cleanName);
        
        // Tampilkan di UI
        GreetingsModule.displayOutput(greetingMessage);
        GreetingsModule.updateGreetingMessage(`Halo, ${cleanName}! 🎉`);
    },
    
    /**
     * Menangani input yang tidak valid
     */
    handleInvalidInput: function() {
        const errorMessage = `${APP_CONFIG.messages.noName}. ${APP_CONFIG.messages.tryAgain} 😊`;
        
        console.warn("⚠️ Invalid input dari user");
        
        // Tampilkan pesan error
        GreetingsModule.displayOutput(errorMessage);
    }
};

console.log("✅ User Input module loaded");