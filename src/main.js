import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector('[data-hero]');
const motion = gsap.matchMedia();

if (hero) {
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const title = hero.querySelector('[data-hero-title]');
    const name = hero.querySelector('[data-hero-name]');
    const description = hero.querySelector('[data-hero-description]');
    const cards = hero.querySelectorAll('[data-hero-card]');
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });

    entrance
      .from(title, { yPercent: 105, duration: 0.65 })
      .from([name, description], { y: 18, opacity: 0, duration: 0.45, stagger: 0.12 }, '-=0.36');

    if (cards[0]?.getClientRects().length) {
      entrance.from(cards, { y: 64, opacity: 0, duration: 0.6, stagger: 0.12 }, '-=0.3');
    }
  });
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => motion.revert());
}
