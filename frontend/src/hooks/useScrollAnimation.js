import { useEffect } from 'react';

export default function useScrollAnimation() {
    useEffect(() => {
        // Create Intersection Observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -100px 0px'
            }
        );

        // Select all elements to animate
        const animateElements = document.querySelectorAll(
            '.section-header, .section-title, .section-subtitle, ' +
            '.feature-card, .feature-icon, .split-content, .split-visual, ' +
            '.content-badge, .feature-list li, .code-editor, .code-line, ' +
            '.cta-content, .cta-content h2, .cta-content p, .btn-cta'
        );

        // Observe each element
        animateElements.forEach((el) => {
            observer.observe(el);
        });

        // Cleanup
        return () => {
            animateElements.forEach((el) => {
                observer.unobserve(el);
            });
        };
    }, []);
}
