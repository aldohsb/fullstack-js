/**
 * main.js
 * Entry point untuk Text Transformer application
 * Handles initialization dan event binding
 */

const TextTransformerApp = {
    /**
     * Initialize application
     */
    init: function() {
        console.log("🚀 Text Transformer initializing...");
        
        // Bind all event listeners
        this.bindEvents();
        
        // Initialize stats dengan empty text
        const stats = StatsCalculator.calculateAll('');
        StatsCalculator.updateUI(stats);
        
        console.log("✅ Text Transformer ready!");
    },
    
    /**
     * Bind all event listeners
     */
    bindEvents: function() {
        // Get input element
        const inputEl = document.getElementById(TEXT_CONFIG.elements.textInput);
        
        // Input event untuk real-time stats update
        // Menggunakan debounce untuk optimize performance
        let debounceTimer;
        inputEl.addEventListener('input', (event) => {
            // Clear previous timer
            clearTimeout(debounceTimer);
            
            // Set new timer
            debounceTimer = setTimeout(() => {
                this.handleInputChange(event);
            }, TEXT_CONFIG.settings.debounceDelay);
        });
        
        // Transformation buttons
        this.bindButton(TEXT_CONFIG.buttons.uppercase, () => Transformers.toUpperCase());
        this.bindButton(TEXT_CONFIG.buttons.lowercase, () => Transformers.toLowerCase());
        this.bindButton(TEXT_CONFIG.buttons.capitalize, () => Transformers.capitalizeWords());
        this.bindButton(TEXT_CONFIG.buttons.reverse, () => Transformers.reverseText());
        this.bindButton(TEXT_CONFIG.buttons.removeSpaces, () => Transformers.removeExtraSpaces());
        this.bindButton(TEXT_CONFIG.buttons.kebabCase, () => Transformers.toKebabCase());
        this.bindButton(TEXT_CONFIG.buttons.snakeCase, () => Transformers.toSnakeCase());
        this.bindButton(TEXT_CONFIG.buttons.camelCase, () => Transformers.toCamelCase());
        
        // Utility buttons
        this.bindButton(TEXT_CONFIG.buttons.clear, () => Transformers.clearAll());
        this.bindButton(TEXT_CONFIG.buttons.sample, () => Transformers.loadSample());
        
        // Copy button
        this.bindButton(TEXT_CONFIG.elements.copyButton, () => Transformers.copyToClipboard());
        
        // Keyboard shortcuts
        this.bindKeyboardShortcuts();
        
        console.log("📌 All event listeners bound");
    },
    
    /**
     * Bind single button click event
     * @param {string} buttonId - ID of button
     * @param {Function} handler - Click handler function
     */
    bindButton: function(buttonId, handler) {
        const button = document.getElementById(buttonId);
        if (button) {
            button.addEventListener('click', handler);
        } else {
            console.warn(`⚠️ Button with ID '${buttonId}' not found`);
        }
    },
    
    /**
     * Handle input change event
     * @param {Event} event - Input event
     */
    handleInputChange: function(event) {
        const text = event.target.value;
        
        // Calculate and update statistics
        const stats = StatsCalculator.calculateAll(text);
        StatsCalculator.updateUI(stats);
        
        // Optional: Log untuk debugging
        // console.log("📊 Stats updated:", stats);
    },
    
    /**
     * Bind keyboard shortcuts
     */
    bindKeyboardShortcuts: function() {
        document.addEventListener('keydown', (event) => {
            // Ctrl/Cmd + U = Uppercase
            if ((event.ctrlKey || event.metaKey) && event.key === 'u') {
                event.preventDefault();
                Transformers.toUpperCase();
            }
            
            // Ctrl/Cmd + L = Lowercase
            if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
                event.preventDefault();
                Transformers.toLowerCase();
            }
            
            // Ctrl/Cmd + Shift + C = Clear
            if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'C') {
                event.preventDefault();
                Transformers.clearAll();
            }
            
            // Escape = Clear output
            if (event.key === 'Escape') {
                const outputEl = document.getElementById(TEXT_CONFIG.elements.textOutput);
                outputEl.value = '';
            }
        });
        
        console.log("⌨️ Keyboard shortcuts enabled");
        console.log("  Ctrl+U = Uppercase");
        console.log("  Ctrl+L = Lowercase");
        console.log("  Ctrl+Shift+C = Clear all");
        console.log("  Escape = Clear output");
    },
    
    /**
     * Show notification (future enhancement)
     * @param {string} message - Notification message
     * @param {string} type - Notification type (success, error, info)
     */
    showNotification: function(message, type = 'info') {
        // Placeholder untuk future notification system
        console.log(`${type.toUpperCase()}: ${message}`);
    },
    
    /**
     * Get application info
     * @returns {Object} App information
     */
    getInfo: function() {
        return {
            name: "Text Transformer",
            version: "1.0.0",
            author: "JavaScript Learner",
            features: [
                "String case transformations",
                "Text reversal",
                "Remove extra spaces",
                "Case conventions (kebab, snake, camel)",
                "Real-time statistics",
                "Copy to clipboard",
                "Keyboard shortcuts"
            ]
        };
    }
};

/**
 * DOMContentLoaded event listener
 * Initialize app when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log("📄 DOM Content Loaded");
    
    // Initialize application
    TextTransformerApp.init();
    
    // Log app info
    const info = TextTransformerApp.getInfo();
    console.log(`📱 ${info.name} v${info.version}`);
    console.log(`✨ Features: ${info.features.length} active`);
});

/**
 * Window load event
 * Fired when all resources are loaded
 */
window.addEventListener('load', function() {
    console.log("🌐 Window fully loaded");
});

/**
 * Expose app to global scope untuk debugging
 */
window.TextTransformerApp = TextTransformerApp;

console.log("✅ Main module loaded");