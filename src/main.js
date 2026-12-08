import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector('[data-hero]');
const motion = gsap.matchMedia();
const desktop = '(min-width: 1240px)';
const allowMotion = '(prefers-reduced-motion: no-preference)';

if (hero) {
  motion.add(allowMotion, () => {
    const letters = hero.querySelectorAll('[data-hero-letter]');
    const name = hero.querySelector('[data-hero-name]');
    const description = hero.querySelector('[data-hero-description]');
    const cards = hero.querySelectorAll('[data-hero-card]');
    const shapes = hero.querySelectorAll('[data-hero-shape]');
    const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });

    entrance
      .from(letters, {
        yPercent: 105,
        duration: 0.6,
        ease: 'back.out(1.45)',
        stagger: 0.05,
      })
      .from([name, description], { y: 18, opacity: 0, duration: 0.45, stagger: 0.12 }, '-=0.42');

    if (cards[0]?.getClientRects().length) {
      entrance.from(cards, {
        x: window.matchMedia(desktop).matches ? (index) => index === 0 ? -88 : 88 : 0,
        y: 64,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
      }, '-=0.3');
    }

    if (shapes.length) {
      gsap.to(shapes, {
        yPercent: (_, shape) => Number(shape.dataset.heroShape),
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '+=24%',
          scrub: 0.45,
        },
      });
    }
  });
}

motion.add({ allowed: allowMotion, desktop }, ({ conditions }) => {
  if (!conditions.allowed) return;

  const heroSection = hero?.closest('.hero');
  const cardPositions = heroSection?.querySelectorAll('.hero__card-position');
  let removeHeroPointerEvents;

  if (conditions.desktop && cardPositions?.length) {
    gsap.to(cardPositions, {
      y: (index) => index === 0 ? -116 : 74,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      },
    });

    const tilt = [...cardPositions].map((card) => ({
      x: gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' }),
      y: gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' }),
    }));

    const moveCards = (event) => {
      if (event.pointerType === 'touch') return;

      const rect = heroSection.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      tilt.forEach((card, index) => {
        const direction = index === 0 ? 1 : -1;
        card.x(-y * 20 * direction);
        card.y(x * 26 * direction);
      });
    };

    const resetCards = () => tilt.forEach((card) => {
      card.x(0);
      card.y(0);
    });

    heroSection.addEventListener('pointermove', moveCards);
    heroSection.addEventListener('pointerleave', resetCards);
    removeHeroPointerEvents = () => {
      heroSection.removeEventListener('pointermove', moveCards);
      heroSection.removeEventListener('pointerleave', resetCards);
    };
  }

  const enter = (trigger) => ({
    trigger,
    start: 'top 84%',
    toggleActions: 'play none none reverse',
  });

  const reveal = (trigger, targets, options = {}) => gsap.from(targets, {
    y: 28,
    opacity: 0,
    duration: 0.7,
    ease: 'power3.out',
    ...options,
    scrollTrigger: enter(trigger),
  });

  const howBuild = document.querySelector('.how-build');
  if (howBuild) {
    const copy = howBuild.querySelector('.how-build__copy');
    const list = howBuild.querySelector('.how-build__list');
    reveal(copy, copy.children, { y: 44, stagger: 0.1 });
    reveal(list, list.children, { y: 36, stagger: { each: 0.17, from: 'start' } });

    howBuild.querySelectorAll('[data-how-demo]').forEach((demo) => {
      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: demo, start: 'top 90%', end: 'bottom 63%', scrub: 0.3 },
      });

      switch (demo.dataset.howDemo) {
        case 'flow': {
          const path = demo.querySelector('[data-demo-path]');
          const length = path.getTotalLength();
          timeline
            .fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 0.6 })
            .from(demo.querySelector('[data-demo-result]'), { x: 18, opacity: 0, duration: 0.4 }, 0.6);
          break;
        }
        case 'viewport':
          timeline
            .from(demo.querySelector('[data-demo-viewport]'), { attr: { width: 248 }, duration: 1 }, 0)
            .from(demo.querySelector('[data-demo-tile]'), { x: 108, y: -30, duration: 1 }, 0);
          break;
        case 'cards':
          timeline.from(demo.querySelectorAll('[data-demo-card]'), {
            x: (index) => index === 0 ? 58 : -58,
            rotation: (index) => index === 0 ? -13 : 13,
            transformOrigin: '50% 50%',
            duration: 1,
          });
          break;
        case 'layers':
          timeline.from(demo.querySelectorAll('[data-demo-layer]'), {
            y: (index) => [42, 0, -42][index],
            x: (index) => [-17, 0, 17][index],
            duration: 1,
          });
          break;
      }
    });
  }

  const selectedWork = document.querySelector('.selected-work');
  if (selectedWork) {
    const copy = selectedWork.querySelector('.selected-work__copy');
    reveal(copy, copy.children, { stagger: 0.1 });

    selectedWork.querySelectorAll('.selected-work__item').forEach((card, index) => {
      const x = conditions.desktop ? [-38, 38][index] : 0;
      reveal(card, card, { x, y: 24 });

      gsap.fromTo(card.querySelector('.selected-work__image'),
        { clipPath: 'inset(8% 43% 8% 43%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: enter(card),
        }
      );
    });
  }

  const caseStudies = document.querySelector('.case-studies');
  if (caseStudies) {
    const copy = caseStudies.querySelector('.case-studies__copy');
    reveal(copy, copy.children, { stagger: 0.1 });
    caseStudies.querySelectorAll('.case-studies__item').forEach((item, index) => {
      const side = index % 2 === 0 ? -1 : 1;
      gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: enter(item) })
        .fromTo(item,
          { clipPath: side < 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45 })
        .from(item.querySelector('.case-studies__heading'), { x: side * 34, opacity: 0, duration: 0.48 }, 0.28)
        .from(item.querySelectorAll('.case-studies__detail'), {
          x: -side * 34, opacity: 0, stagger: 0.11, duration: 0.48,
        }, 0.4);
    });
  }

  const career = document.querySelector('.career');
  if (career) {
    const copy = career.querySelector('.career__copy');
    reveal(copy, copy.children, { stagger: 0.1 });
    career.querySelectorAll('.career__item').forEach((item) => {
      gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: enter(item) })
        .fromTo(item,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7 })
        .from(item.querySelectorAll('.career__company, .career__project'), {
          y: 24, opacity: 0, duration: 0.5, stagger: 0.12,
        }, 0.12);
    });
  }

  const contact = document.querySelector('.contact');
  if (contact) {
    const copy = contact.querySelector('.contact__copy');
    const links = contact.querySelector('.contact__links');
    const title = copy.querySelector('h2');
    gsap.timeline({ defaults: { ease: 'power3.out' }, scrollTrigger: enter(copy) })
      .from(copy.querySelector('.eyebrow'), { y: 16, opacity: 0, duration: 0.3 })
      .fromTo(title,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 48% 0%)', duration: 0.42 }, 0.12)
      .to(title, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.42 }, '+=0.06')
      .from(copy.querySelector('.desc'), { y: 16, opacity: 0, duration: 0.35 }, '-=0.18');
    reveal(links, links.children, { opacity: 0.35, stagger: 0.12 });
  }

  return removeHeroPointerEvents;
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    motion.revert();
  });
}
