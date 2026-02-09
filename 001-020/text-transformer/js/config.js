/**
 * config.js
 * Configuration file untuk Text Transformer
 * Menyimpan semua konstanta, settings, dan sample data
 */

const TEXT_CONFIG = {
    // Element IDs
    elements: {
        textInput: "text-input",
        textOutput: "text-output",
        liveCounter: "live-counter",
        charCount: "char-count",
        charNoSpace: "char-no-space",
        wordCount: "word-count",
        lineCount: "line-count",
        copyButton: "btn-copy"
    },
    
    // Button IDs untuk transformations
    buttons: {
        uppercase: "btn-uppercase",
        lowercase: "btn-lowercase",
        capitalize: "btn-capitalize",
        reverse: "btn-reverse",
        removeSpaces: "btn-remove-spaces",
        kebabCase: "btn-kebab-case",
        snakeCase: "btn-snake-case",
        camelCase: "btn-camel-case",
        clear: "btn-clear",
        sample: "btn-sample"
    },
    
    // Sample text untuk demo
    sampleTexts: [
        "JavaScript is an amazing programming language! It powers the web and enables interactive experiences.",
        "The Quick Brown Fox Jumps Over The Lazy Dog. This sentence contains all letters of the alphabet!",
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
        "Hello World! Welcome to the exciting journey of learning JavaScript string manipulation."
    ],
    
    // Messages
    messages: {
        copied: "✅ Copied!",
        copyDefault: "📋 Copy",
        emptyInput: "Please enter some text first!",
        transformSuccess: "Text transformed successfully!"
    },
    
    // Settings
    settings: {
        copyTimeout: 2000,  // Duration untuk reset copy button (ms)
        animationDuration: 300,  // Duration untuk animasi (ms)
        debounceDelay: 300  // Delay untuk debounce input (ms)
    },
    
    // Regex patterns
    patterns: {
        // Match multiple spaces
        multipleSpaces: /\s+/g,
        // Match word boundaries
        wordBoundary: /\b\w/g,
        // Match non-word characters untuk kebab/snake case
        nonWord: /[^a-zA-Z0-9]+/g,
        // Match whitespace
        whitespace: /\s/g
    }
};

// Freeze configuration untuk prevent modification
Object.freeze(TEXT_CONFIG);
Object.freeze(TEXT_CONFIG.elements);
Object.freeze(TEXT_CONFIG.buttons);
Object.freeze(TEXT_CONFIG.messages);
Object.freeze(TEXT_CONFIG.settings);
Object.freeze(TEXT_CONFIG.patterns);

console.log("✅ Text Transformer config loaded");