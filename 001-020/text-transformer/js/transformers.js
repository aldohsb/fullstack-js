/**
 * transformers.js
 * Module untuk semua text transformation functions
 * Menggunakan string methods untuk transform text
 */

const Transformers = {
    /**
     * Get input text dari textarea
     * @returns {string} Input text
     */
    getInputText: function() {
        const inputEl = document.getElementById(TEXT_CONFIG.elements.textInput);
        return inputEl.value;
    },
    
    /**
     * Set output text ke textarea output
     * @param {string} text - Text untuk di-output
     */
    setOutputText: function(text) {
        const outputEl = document.getElementById(TEXT_CONFIG.elements.textOutput);
        outputEl.value = text;
    },
    
    /**
     * Transform text to UPPERCASE
     */
    toUpperCase: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // String method: toUpperCase()
        const transformed = text.toUpperCase();
        this.setOutputText(transformed);
        
        console.log("🔤 Transformed to UPPERCASE");
    },
    
    /**
     * Transform text to lowercase
     */
    toLowerCase: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // String method: toLowerCase()
        const transformed = text.toLowerCase();
        this.setOutputText(transformed);
        
        console.log("🔤 Transformed to lowercase");
    },
    
    /**
     * Capitalize first letter of each word
     */
    capitalizeWords: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.capitalizeWords(text);
        this.setOutputText(transformed);
        
        console.log("🔤 Capitalized words");
    },
    
    /**
     * Reverse the entire text
     */
    reverseText: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.reverse(text);
        this.setOutputText(transformed);
        
        console.log("↩️ Reversed text");
    },
    
    /**
     * Remove extra spaces (multiple spaces to single space)
     */
    removeExtraSpaces: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.removeExtraSpaces(text);
        this.setOutputText(transformed);
        
        console.log("🗜️ Removed extra spaces");
    },
    
    /**
     * Convert to kebab-case
     */
    toKebabCase: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.toKebabCase(text);
        this.setOutputText(transformed);
        
        console.log("🔗 Transformed to kebab-case");
    },
    
    /**
     * Convert to snake_case
     */
    toSnakeCase: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.toSnakeCase(text);
        this.setOutputText(transformed);
        
        console.log("🐍 Transformed to snake_case");
    },
    
    /**
     * Convert to camelCase
     */
    toCamelCase: function() {
        const text = this.getInputText();
        
        if (StringUtils.isEmpty(text)) {
            alert(TEXT_CONFIG.messages.emptyInput);
            return;
        }
        
        // Use utility function
        const transformed = StringUtils.toCamelCase(text);
        this.setOutputText(transformed);
        
        console.log("🐫 Transformed to camelCase");
    },
    
    /**
     * Copy output text to clipboard
     */
    copyToClipboard: function() {
        const outputEl = document.getElementById(TEXT_CONFIG.elements.textOutput);
        const text = outputEl.value;
        
        if (StringUtils.isEmpty(text)) {
            alert("Nothing to copy!");
            return;
        }
        
        // Modern clipboard API
        navigator.clipboard.writeText(text)
            .then(() => {
                this.showCopySuccess();
                console.log("📋 Text copied to clipboard");
            })
            .catch(err => {
                console.error("Failed to copy:", err);
                // Fallback method
                this.fallbackCopy(outputEl);
            });
    },
    
    /**
     * Show copy success feedback
     */
    showCopySuccess: function() {
        const copyBtn = document.getElementById(TEXT_CONFIG.elements.copyButton);
        const originalHTML = copyBtn.innerHTML;
        
        // Change button text
        copyBtn.innerHTML = `<span class="copy-icon">✅</span><span class="copy-text">${TEXT_CONFIG.messages.copied}</span>`;
        copyBtn.classList.add('copied');
        
        // Reset after timeout
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.classList.remove('copied');
        }, TEXT_CONFIG.settings.copyTimeout);
    },
    
    /**
     * Fallback copy method untuk browser yang tidak support clipboard API
     * @param {HTMLElement} element - Element yang akan di-copy
     */
    fallbackCopy: function(element) {
        element.select();
        element.setSelectionRange(0, 99999); // For mobile
        
        try {
            document.execCommand('copy');
            this.showCopySuccess();
            console.log("📋 Text copied (fallback method)");
        } catch (err) {
            console.error("Failed to copy:", err);
            alert("Failed to copy text. Please copy manually.");
        }
    },
    
    /**
     * Clear all text (input dan output)
     */
    clearAll: function() {
        const inputEl = document.getElementById(TEXT_CONFIG.elements.textInput);
        const outputEl = document.getElementById(TEXT_CONFIG.elements.textOutput);
        
        inputEl.value = '';
        outputEl.value = '';
        
        // Reset statistics
        const stats = StatsCalculator.calculateAll('');
        StatsCalculator.updateUI(stats);
        
        console.log("🗑️ All text cleared");
    },
    
    /**
     * Load sample text
     */
    loadSample: function() {
        const inputEl = document.getElementById(TEXT_CONFIG.elements.textInput);
        const sampleText = StringUtils.getRandomSample();
        
        inputEl.value = sampleText;
        
        // Update statistics
        const stats = StatsCalculator.calculateAll(sampleText);
        StatsCalculator.updateUI(stats);
        
        console.log("💡 Sample text loaded");
    }
};

console.log("✅ Transformers module loaded");