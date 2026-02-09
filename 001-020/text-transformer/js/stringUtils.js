/**
 * stringUtils.js
 * Utility functions untuk string manipulation
 * Berisi helper functions yang reusable
 */

const StringUtils = {
    /**
     * Check apakah string kosong atau hanya whitespace
     * @param {string} str - String yang akan dicek
     * @returns {boolean} true jika kosong/whitespace, false jika ada content
     */
    isEmpty: function(str) {
        return !str || str.trim().length === 0;
    },
    
    /**
     * Remove extra spaces (multiple spaces jadi single space)
     * @param {string} str - String input
     * @returns {string} String dengan single spaces
     */
    removeExtraSpaces: function(str) {
        // Replace multiple spaces dengan single space
        // Trim whitespace di awal dan akhir
        return str.replace(TEXT_CONFIG.patterns.multipleSpaces, ' ').trim();
    },
    
    /**
     * Capitalize first letter of each word
     * @param {string} str - String input
     * @returns {string} String dengan setiap kata dikapitalisasi
     */
    capitalizeWords: function(str) {
        // Split jadi array kata, capitalize tiap kata, join kembali
        return str
            .toLowerCase()
            .split(' ')
            .map(word => {
                // Handle empty strings dari multiple spaces
                if (word.length === 0) return word;
                // Capitalize first letter, lowercase sisanya
                return word.charAt(0).toUpperCase() + word.slice(1);
            })
            .join(' ');
    },
    
    /**
     * Convert string to kebab-case
     * @param {string} str - String input
     * @returns {string} String dalam kebab-case format
     */
    toKebabCase: function(str) {
        return str
            .trim()
            .toLowerCase()
            // Replace non-alphanumeric dengan dash
            .replace(TEXT_CONFIG.patterns.nonWord, '-')
            // Replace multiple dashes dengan single dash
            .replace(/-+/g, '-')
            // Remove leading/trailing dashes
            .replace(/^-+|-+$/g, '');
    },
    
    /**
     * Convert string to snake_case
     * @param {string} str - String input
     * @returns {string} String dalam snake_case format
     */
    toSnakeCase: function(str) {
        return str
            .trim()
            .toLowerCase()
            // Replace non-alphanumeric dengan underscore
            .replace(TEXT_CONFIG.patterns.nonWord, '_')
            // Replace multiple underscores dengan single underscore
            .replace(/_+/g, '_')
            // Remove leading/trailing underscores
            .replace(/^_+|_+$/g, '');
    },
    
    /**
     * Convert string to camelCase
     * @param {string} str - String input
     * @returns {string} String dalam camelCase format
     */
    toCamelCase: function(str) {
        // Split by non-word characters
        const words = str
            .trim()
            .toLowerCase()
            .split(TEXT_CONFIG.patterns.nonWord)
            .filter(word => word.length > 0);
        
        // First word lowercase, capitalize rest
        return words
            .map((word, index) => {
                if (index === 0) return word;
                return word.charAt(0).toUpperCase() + word.slice(1);
            })
            .join('');
    },
    
    /**
     * Reverse string
     * @param {string} str - String input
     * @returns {string} Reversed string
     */
    reverse: function(str) {
        // Convert to array, reverse, join back
        return str.split('').reverse().join('');
    },
    
    /**
     * Get random sample text
     * @returns {string} Random sample text dari config
     */
    getRandomSample: function() {
        const samples = TEXT_CONFIG.sampleTexts;
        const randomIndex = Math.floor(Math.random() * samples.length);
        return samples[randomIndex];
    },
    
    /**
     * Truncate string dengan ellipsis
     * @param {string} str - String input
     * @param {number} maxLength - Maximum length
     * @returns {string} Truncated string
     */
    truncate: function(str, maxLength) {
        if (str.length <= maxLength) return str;
        return str.slice(0, maxLength) + '...';
    },
    
    /**
     * Count occurrences of substring dalam string
     * @param {string} str - String utama
     * @param {string} substr - Substring yang dicari
     * @returns {number} Jumlah occurrence
     */
    countOccurrences: function(str, substr) {
        if (!substr) return 0;
        const regex = new RegExp(substr, 'gi');
        const matches = str.match(regex);
        return matches ? matches.length : 0;
    }
};

console.log("✅ String Utils module loaded");