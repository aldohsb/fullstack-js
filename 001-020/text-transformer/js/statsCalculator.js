/**
 * statsCalculator.js
 * Module untuk menghitung berbagai statistik dari text
 * Character count, word count, line count, dll
 */

const StatsCalculator = {
    /**
     * Hitung total karakter (termasuk spaces)
     * @param {string} text - Text input
     * @returns {number} Total karakter
     */
    countCharacters: function(text) {
        return text.length;
    },
    
    /**
     * Hitung karakter tanpa spaces
     * @param {string} text - Text input
     * @returns {number} Karakter tanpa spaces
     */
    countCharactersNoSpace: function(text) {
        // Remove semua whitespace dan hitung
        return text.replace(TEXT_CONFIG.patterns.whitespace, '').length;
    },
    
    /**
     * Hitung jumlah kata
     * @param {string} text - Text input
     * @returns {number} Jumlah kata
     */
    countWords: function(text) {
        // Trim dan check apakah kosong
        const trimmed = text.trim();
        if (trimmed.length === 0) return 0;
        
        // Split by whitespace dan filter empty strings
        const words = trimmed.split(/\s+/).filter(word => word.length > 0);
        return words.length;
    },
    
    /**
     * Hitung jumlah baris
     * @param {string} text - Text input
     * @returns {number} Jumlah baris
     */
    countLines: function(text) {
        // Jika kosong, return 0
        if (text.trim().length === 0) return 0;
        
        // Split by newline dan count
        // +1 karena baris terakhir tidak punya newline
        const lines = text.split('\n').filter(line => line.trim().length > 0);
        return lines.length;
    },
    
    /**
     * Calculate semua statistics sekaligus
     * @param {string} text - Text input
     * @returns {Object} Object berisi semua stats
     */
    calculateAll: function(text) {
        return {
            characters: this.countCharacters(text),
            charactersNoSpace: this.countCharactersNoSpace(text),
            words: this.countWords(text),
            lines: this.countLines(text)
        };
    },
    
    /**
     * Update UI dengan statistics
     * @param {Object} stats - Statistics object
     */
    updateUI: function(stats) {
        // Get elements
        const charCountEl = document.getElementById(TEXT_CONFIG.elements.charCount);
        const charNoSpaceEl = document.getElementById(TEXT_CONFIG.elements.charNoSpace);
        const wordCountEl = document.getElementById(TEXT_CONFIG.elements.wordCount);
        const lineCountEl = document.getElementById(TEXT_CONFIG.elements.lineCount);
        const liveCounterEl = document.getElementById(TEXT_CONFIG.elements.liveCounter);
        
        // Update values dengan animation
        this.animateValue(charCountEl, stats.characters);
        this.animateValue(charNoSpaceEl, stats.charactersNoSpace);
        this.animateValue(wordCountEl, stats.words);
        this.animateValue(lineCountEl, stats.lines);
        
        // Update live counter
        const plural = stats.characters === 1 ? 'character' : 'characters';
        liveCounterEl.textContent = `${stats.characters} ${plural}`;
    },
    
    /**
     * Animate number change dengan class untuk CSS animation
     * @param {HTMLElement} element - Target element
     * @param {number} newValue - New value
     */
    animateValue: function(element, newValue) {
        // Add animation class
        element.classList.add('updating');
        
        // Update value
        element.textContent = newValue;
        
        // Remove animation class setelah animation selesai
        setTimeout(() => {
            element.classList.remove('updating');
        }, TEXT_CONFIG.settings.animationDuration);
    },
    
    /**
     * Get reading time estimate (words per minute)
     * @param {number} wordCount - Jumlah kata
     * @param {number} wpm - Words per minute (default: 200)
     * @returns {string} Reading time estimate
     */
    getReadingTime: function(wordCount, wpm = 200) {
        const minutes = Math.ceil(wordCount / wpm);
        if (minutes < 1) return "Less than 1 minute";
        if (minutes === 1) return "1 minute";
        return `${minutes} minutes`;
    },
    
    /**
     * Get text complexity score (simple metric)
     * @param {string} text - Text input
     * @returns {Object} Complexity info
     */
    getComplexity: function(text) {
        const words = text.trim().split(/\s+/);
        if (words.length === 0) {
            return { score: 0, level: "None" };
        }
        
        // Average word length
        const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        
        // Simple complexity score based on avg word length
        let level;
        if (avgWordLength < 4) level = "Easy";
        else if (avgWordLength < 6) level = "Medium";
        else level = "Complex";
        
        return {
            score: avgWordLength.toFixed(1),
            level: level
        };
    }
};

console.log("✅ Stats Calculator module loaded");