import { useState, useEffect, useRef } from 'react'

export function useScrollAnimation(threshold = 0.1) {
    const [isVisible, setIsVisible] = useState(false)
    const elementRef = useRef()

    useEffect(() => {
        const element = elementRef.current
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting)
            },
            {
                threshold,
                rootMargin: '0px 0px -50px 0px'
            }
        )

        if (element) {
            observer.observe(element)
        }

        return () => {
            if (element) {
                observer.unobserve(element)
            }
        }
    }, [threshold])

    return [elementRef, isVisible]
}
