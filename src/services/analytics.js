// Simple analytics and performance monitoring
export class Analytics {
    constructor() {
        this.startTime = performance.now()
        this.metrics = {}
    }

    // Track page load time
    trackPageLoad() {
        window.addEventListener('load', () => {
            const loadTime = performance.now() - this.startTime
            this.metrics.pageLoadTime = loadTime
            console.log(`Page loaded in ${loadTime.toFixed(2)}ms`)
        })
    }

    // Track Core Web Vitals
    trackWebVitals() {
        // Largest Contentful Paint
        new PerformanceObserver((list) => {
            const entries = list.getEntries()
            const lastEntry = entries[entries.length - 1]
            this.metrics.lcp = lastEntry.startTime
            console.log('LCP:', lastEntry.startTime)
        }).observe({ type: 'largest-contentful-paint', buffered: true })

        // First Input Delay
        new PerformanceObserver((list) => {
            const firstInput = list.getEntries()[0]
            if (firstInput) {
                this.metrics.fid = firstInput.processingStart - firstInput.startTime
                console.log('FID:', this.metrics.fid)
            }
        }).observe({ type: 'first-input', buffered: true })

        // Cumulative Layout Shift
        let clsValue = 0
        new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value
                }
            }
            this.metrics.cls = clsValue
            console.log('CLS:', clsValue)
        }).observe({ type: 'layout-shift', buffered: true })
    }

    // Track user interactions
    trackInteraction(action, category = 'engagement') {
        console.log(`User interaction: ${category} - ${action}`)
        // In production, send to analytics service
    }

    // Get all metrics
    getMetrics() {
        return this.metrics
    }
}

export const analytics = new Analytics()
