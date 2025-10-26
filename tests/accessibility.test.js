// Accessibility Tests for Engineering Resume
class AccessibilityTester {
    constructor() {
        this.errors = [];
        this.warnings = [];
        this.init();
    }

    init() {
        this.testColorContrast();
        this.testKeyboardNavigation();
        this.testScreenReaderCompatibility();
        this.testFocusManagement();
        this.testSemanticHTML();
        this.generateReport();
    }

    testColorContrast() {
        console.log('Testing color contrast...');
        
        // Test primary color combinations
        const combinations = [
            { bg: '#6B46C1', fg: '#FFFFFF', name: 'Primary button' },
            { bg: '#FFFFFF', fg: '#334155', name: 'Body text' },
            { bg: '#F8FAFC', fg: '#334155', name: 'Light background' }
        ];

        combinations.forEach(combo => {
            const ratio = this.calculateContrastRatio(combo.bg, combo.fg);
            if (ratio < 4.5) {
                this.errors.push(`Low contrast ratio (${ratio.toFixed(2)}) for ${combo.name}`);
            } else {
                console.log(`✓ Good contrast ratio (${ratio.toFixed(2)}) for ${combo.name}`);
            }
        });
    }

    calculateContrastRatio(bg, fg) {
        // Simplified contrast ratio calculation
        const bgLum = this.getLuminance(bg);
        const fgLum = this.getLuminance(fg);
        const lighter = Math.max(bgLum, fgLum);
        const darker = Math.min(bgLum, fgLum);
        return (lighter + 0.05) / (darker + 0.05);
    }

    getLuminance(hex) {
        // Convert hex to RGB and calculate relative luminance
        const rgb = this.hexToRgb(hex);
        const [r, g, b] = rgb.map(c => {
            c = c / 255;
            return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? [
            parseInt(result[1], 16),
            parseInt(result[2], 16),
            parseInt(result[3], 16)
        ] : null;
    }

    testKeyboardNavigation() {
        console.log('Testing keyboard navigation...');
        
        const focusableElements = document.querySelectorAll(
            'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) {
            this.errors.push('No focusable elements found');
            return;
        }

        // Test tab order
        let tabIndex = 0;
        focusableElements.forEach((element, index) => {
            const elementTabIndex = element.tabIndex;
            if (elementTabIndex >= 0 && elementTabIndex < tabIndex) {
                this.warnings.push(`Tab order issue at element ${index}`);
            }
            tabIndex = Math.max(tabIndex, elementTabIndex);
        });

        console.log(`✓ Found ${focusableElements.length} focusable elements`);
    }

    testScreenReaderCompatibility() {
        console.log('Testing screen reader compatibility...');
        
        // Check for alt text on images
        const images = document.querySelectorAll('img');
        images.forEach((img, index) => {
            if (!img.alt && !img.getAttribute('aria-label')) {
                this.errors.push(`Image ${index} missing alt text`);
            }
        });

        // Check for form labels
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach((input, index) => {
            const hasLabel = document.querySelector(`label[for="${input.id}"]`) || 
                           input.getAttribute('aria-label') || 
                           input.getAttribute('aria-labelledby');
            if (!hasLabel) {
                this.errors.push(`Form input ${index} missing label`);
            }
        });

        // Check for heading hierarchy
        const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
        let lastLevel = 0;
        headings.forEach((heading, index) => {
            const level = parseInt(heading.tagName.charAt(1));
            if (level > lastLevel + 1) {
                this.warnings.push(`Heading level skip at heading ${index} (${heading.tagName})`);
            }
            lastLevel = level;
        });

        console.log(`✓ Checked ${images.length} images, ${inputs.length} inputs, ${headings.length} headings`);
    }

    testFocusManagement() {
        console.log('Testing focus management...');
        
        // Check for focus indicators
        const focusableElements = document.querySelectorAll('a, button, input, select, textarea');
        focusableElements.forEach((element, index) => {
            const styles = window.getComputedStyle(element, ':focus');
            const hasOutline = styles.outline !== 'none' && styles.outline !== '0px';
            const hasBoxShadow = styles.boxShadow !== 'none';
            
            if (!hasOutline && !hasBoxShadow) {
                this.warnings.push(`Element ${index} (${element.tagName}) may lack focus indicator`);
            }
        });

        console.log(`✓ Checked focus indicators for ${focusableElements.length} elements`);
    }

    testSemanticHTML() {
        console.log('Testing semantic HTML...');
        
        // Check for semantic landmarks
        const landmarks = ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer'];
        const foundLandmarks = landmarks.filter(landmark => 
            document.querySelector(landmark)
        );

        if (foundLandmarks.length < 3) {
            this.warnings.push('Consider using more semantic HTML landmarks');
        }

        // Check for proper list usage
        const lists = document.querySelectorAll('ul, ol');
        lists.forEach((list, index) => {
            const hasListItems = list.querySelector('li');
            if (!hasListItems) {
                this.warnings.push(`List ${index} contains no list items`);
            }
        });

        console.log(`✓ Found ${foundLandmarks.length} semantic landmarks, ${lists.length} lists`);
    }

    generateReport() {
        console.log('\n=== ACCESSIBILITY TEST REPORT ===');
        
        if (this.errors.length === 0 && this.warnings.length === 0) {
            console.log('✅ All accessibility tests passed!');
        } else {
            if (this.errors.length > 0) {
                console.log('\n❌ ERRORS:');
                this.errors.forEach(error => console.log(`  - ${error}`));
            }
            
            if (this.warnings.length > 0) {
                console.log('\n⚠️  WARNINGS:');
                this.warnings.forEach(warning => console.log(`  - ${warning}`));
            }
        }
        
        console.log(`\nSummary: ${this.errors.length} errors, ${this.warnings.length} warnings`);
        
        // Return results for automated testing
        return {
            passed: this.errors.length === 0,
            errors: this.errors,
            warnings: this.warnings
        };
    }
}

// Auto-run tests in development
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
            new AccessibilityTester();
        }, 1000);
    });
}

// Export for manual testing
window.AccessibilityTester = AccessibilityTester;