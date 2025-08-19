const createObserver = (type, callback) => {
    const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        callback(entries);
    });
    observer.observe({ type, buffered: true });
};

export class Analytics {
    constructor() {
        this.startTime = performance.now();
        this.metrics = {};
    }

    trackPageLoad() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.startTime;
            this.metrics.pageLoadTime = loadTime;
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        });
    }

    trackWebVitals() {
        createObserver('largest-contentful-paint', (entries) => {
            const lastEntry = entries[entries.length - 1];
            this.metrics.lcp = lastEntry.startTime;
            console.log('LCP:', lastEntry.startTime);
        });

        createObserver('first-input', (entries) => {
            const firstInput = entries[0];
            if (firstInput) {
                this.metrics.fid = firstInput.processingStart - firstInput.startTime;
                console.log('FID:', this.metrics.fid);
            }
        });

        let clsValue = 0;
        createObserver('layout-shift', (entries) => {
            for (const entry of entries) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            }
            this.metrics.cls = clsValue;
            console.log('CLS:', clsValue);
        });
    }

    trackInteraction(action, category = 'engagement') {
        console.log(`User interaction: ${category} - ${action}`);
    }

    getMetrics() {
        return this.metrics;
    }
}

export const analytics = new Analytics();
