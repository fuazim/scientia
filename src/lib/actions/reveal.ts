export function reveal(
    node: HTMLElement,
    { threshold = 0.15, duration = 800, delay = 0, y = 40, x = 0 } = {}
) {
    // Set initial hidden state immediately
    node.style.opacity = '0';
    node.style.transform = `translate(${x}px, ${y}px)`;
    node.style.transition = `opacity ${duration}ms ease-out, transform ${duration}ms ease-out`;
    node.style.willChange = 'opacity, transform';

    if (delay > 0) {
        node.style.transitionDelay = `${delay}ms`;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Small delay to ensure styles are applied
                    requestAnimationFrame(() => {
                        node.style.opacity = '1';
                        node.style.transform = 'translate(0, 0)';
                    });

                    // Stop observing after animation triggers once
                    observer.unobserve(node);
                }
            });
        },
        {
            threshold,
            rootMargin: '-50px 0px' // Element must be 50px inside viewport to trigger
        }
    );

    // Start observing after a small delay to ensure initial state is set
    requestAnimationFrame(() => {
        observer.observe(node);
    });

    return {
        destroy() {
            observer.disconnect();
        }
    };
}
