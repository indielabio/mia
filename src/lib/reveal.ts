const reduced = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

let io: IntersectionObserver | null = null;
let batch = 0;

function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        batch = 0;
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          io?.unobserve(en.target);
          const el = en.target as HTMLElement;
          el.style.opacity = '';
          el.animate(
            [
              { opacity: 0, transform: 'translateY(22px)' },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: 800,
              delay: 90 * Math.min(batch++, 4),
              easing: 'cubic-bezier(.2,.7,.2,1)',
              fill: 'backwards',
            }
          );
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
  }
  return io;
}

/** Svelte action: fades the element up the first time it scrolls into view. */
export function reveal(node: HTMLElement) {
  if (reduced() || typeof IntersectionObserver !== 'function') return;
  if (node.getBoundingClientRect().top > window.innerHeight) node.style.opacity = '0';
  observer().observe(node);
  return {
    destroy() {
      io?.unobserve(node);
    },
  };
}
