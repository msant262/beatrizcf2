// Performance Optimization Module
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        this.setupCriticalResourceHints();
        this.setupImageOptimization();
        this.setupFontOptimization();
        this.setupScrollOptimization();
        this.measurePerformance();
    }

    setupCriticalResourceHints() {
        // DNS prefetch for external resources
        this.addResourceHint('dns-prefetch', 'https://fonts.googleapis.com');
        this.addResourceHint('dns-prefetch', 'https://fonts.gstatic.com');
        this.addResourceHint('dns-prefetch', 'https://cdn.tailwindcss.com');

        // Preconnect to critical origins
        this.addResourceHint('preconnect', 'https://fonts.googleapis.com');
        this.addResourceHint('preconnect', 'https://fonts.gstatic.com', true);
    }

    addResourceHint(rel, href, crossorigin = false) {
        const link = document.createElement('link');
        link.rel = rel;
        link.href = href;
        if (crossorigin) link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    }

    setupImageOptimization() {
        // Implement intersection observer for lazy loading
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    this.loadImage(img);
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        // Observe all images with data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    loadImage(img) {
        return new Promise((resolve, reject) => {
            const imageLoader = new Image();
            imageLoader.onload = () => {
                img.src = img.dataset.src;
                img.classList.remove('skeleton');
                img.classList.add('loaded');
                resolve();
            };
            imageLoader.onerror = reject;
            imageLoader.src = img.dataset.src;
        });
    }

    setupFontOptimization() {
        // Use font-display: swap for better performance
        const fontCSS = `
            @font-face {
                font-family: 'Inter';
                font-display: swap;
                src: url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
            }
        `;
        
        const style = document.createElement('style');
        style.textContent = fontCSS;
        document.head.appendChild(style);
    }

    setupScrollOptimization() {
        // Throttle scroll events for better performance
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollPosition();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    updateScrollPosition() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Update parallax elements
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    measurePerformance() {
        // Measure and report performance metrics
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    const metrics = {
                        dns: perfData.domainLookupEnd - perfData.domainLookupStart,
                        tcp: perfData.connectEnd - perfData.connectStart,
                        ttfb: perfData.responseStart - perfData.requestStart,
                        download: perfData.responseEnd - perfData.responseStart,
                        dom: perfData.domContentLoadedEventEnd - perfData.navigationStart,
                        load: perfData.loadEventEnd - perfData.navigationStart
                    };
                    
                    console.log('Performance Metrics:', metrics);
                    this.reportPerformance(metrics);
                }, 0);
            });
        }
    }

    reportPerformance(metrics) {
        // Send performance data to analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'performance_metrics', {
                custom_map: {
                    'metric1': 'dns_time',
                    'metric2': 'ttfb_time',
                    'metric3': 'load_time'
                }
            });
            
            gtag('event', 'dns_time', { value: Math.round(metrics.dns) });
            gtag('event', 'ttfb_time', { value: Math.round(metrics.ttfb) });
            gtag('event', 'load_time', { value: Math.round(metrics.load) });
        }
    }

    // Critical CSS inlining
    inlineCriticalCSS() {
        const criticalCSS = `
            /* Critical CSS for above-the-fold content */
            body { font-family: Inter, system-ui, sans-serif; margin: 0; }
            .hero-section { min-height: 100vh; display: flex; align-items: center; }
            .nav { position: fixed; top: 0; width: 100%; z-index: 1000; }
            /* Add more critical styles here */
        `;
        
        const style = document.createElement('style');
        style.textContent = criticalCSS;
        document.head.insertBefore(style, document.head.firstChild);
    }

    // Preload next page resources
    preloadNextPage() {
        const links = document.querySelectorAll('a[href^="/"], a[href^="./"]');
        const linkObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const link = entry.target;
                    this.prefetchPage(link.href);
                    linkObserver.unobserve(link);
                }
            });
        });

        links.forEach(link => linkObserver.observe(link));
    }

    prefetchPage(url) {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }
}

// Initialize performance optimizer
document.addEventListener('DOMContentLoaded', () => {
    new PerformanceOptimizer();
});